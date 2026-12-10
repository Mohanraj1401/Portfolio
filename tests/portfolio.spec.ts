import { test, expect } from '@playwright/test';
import { createServer } from 'node:http';
import { once } from 'node:events';
import { navigation, profile, projects } from '../data/portfolio';
import { deliverContact } from '../lib/email';

test('navigation, project case studies, custom 404, and CSP', async ({page, request}) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  const response = await page.goto('/');
  expect(response?.headers()['content-security-policy']).toMatch(/'nonce-[^']+'/);
  expect(response?.headers()['x-content-type-options']).toBe('nosniff');
  await expect(page.getByRole('heading', {level: 1})).toContainText('Securing digital assets.');
  for (const [label, href] of navigation) {
    await page.getByRole('navigation').getByRole('link', {name: label, exact: true}).click();
    await expect(page).toHaveURL(href);
    await expect(page.getByRole('heading', {level: 1})).toBeVisible();
  }
  await page.goto('/projects');
  for (const project of projects) {
    await page.getByRole('link', {name: project.title, exact: true}).click();
    await expect(page).toHaveURL(`/projects/${project.slug}`);
    await expect(page.getByRole('heading', {name: project.title, level: 1})).toBeVisible();
    await page.getByRole('link', {name: 'All projects'}).click();
  }
  expect((await request.get('/projects/unknown-slug')).status()).toBe(404);
  expect(errors).toEqual([]);
});

test('mobile layout, skills, and keyboard navigation', async ({page}) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  await page.setViewportSize({width: 390, height: 844});
  await page.emulateMedia({reducedMotion: 'reduce'});
  await page.goto('/');
  await expect(page.locator('.static-globe')).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', {name: 'Skip to content'})).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('#main')).toBeFocused();
  await page.getByRole('button', {name: 'Open menu'}).click();
  await page.getByRole('navigation').getByRole('link', {name: 'Skills'}).click();
  await page.getByRole('button', {name: 'Cloud', exact: true}).click();
  await expect(page.getByRole('heading', {name: 'IAM', exact: true})).toBeVisible();
  await page.getByRole('button', {name: 'MOVI AI'}).click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('button', {name: 'MOVI AI'})).toBeFocused();
  expect(errors).toEqual([]);
});

test('resume pending state or download', async ({page}) => {
  await page.goto('/about#resume');
  if (!profile.resume) {
    await expect(page.getByText('Resume PDF pending.')).toBeVisible();
    return;
  }
  const download = page.waitForEvent('download');
  await page.getByRole('link', {name: 'Download resume'}).click();
  expect((await download).suggestedFilename).toMatch(/\.pdf$/);
});

test('assistant validation, approved response, and provider failure', async ({request}) => {
  const server = createServer((incoming, response) => {
    const chunks: Buffer[] = [];
    incoming.on('data', chunk => chunks.push(chunk));
    incoming.on('end', () => {
      if (Buffer.concat(chunks).toString().includes('provider failure')) {
        response.writeHead(500).end();
        return;
      }
      response.writeHead(200, {'Content-Type': 'application/json'});
      response.end(JSON.stringify({choices: [{message: {content: '{"topic":"network"}'}}]}));
    });
  });
  server.listen(Number(process.env.PLAYWRIGHT_PORT ?? 3110) + 1, '127.0.0.1');
  await once(server, 'listening');
  try {
    const endpoint = '/api/assistant';
    expect((await request.post(endpoint, {data: {messages: []}})).status()).toBe(400);
    expect((await request.post(endpoint, {data: {messages: [{role: 'user', content: 'a'.repeat(17000)}]}})).status()).toBe(413);
    const approved = await request.post(endpoint, {data: {messages: [{role: 'user', content: 'Tell me about Network Guardian PRO'}]}});
    expect(approved.status()).toBe(200);
    expect(await approved.json()).toEqual({message: expect.stringContaining('Network Guardian PRO'), mode: 'provider'});
    expect((await request.post(endpoint, {data: {messages: [{role: 'user', content: 'provider failure'}]}})).status()).toBe(503);
  } finally {
    await new Promise<void>((resolve, reject) => server.close(err => err ? reject(err) : resolve()));
  }
});

test('contact validation, unavailable delivery, and rate limit', async ({request}) => {
  const data = {name: 'Test Visitor', email: 'visitor@example.com', subject: 'Inquiry', message: 'This is a test message.'};
  expect((await request.post('/api/contact', {data: {...data, email: 'invalid'}})).status()).toBe(400);
  expect((await request.post('/api/contact', {data: {...data, website: 'spam'}})).status()).toBe(400);
  for (let i = 0; i < 3; i += 1) {
    expect((await request.post('/api/contact', {data})).status()).toBe(503);
  }
  const limited = await request.post('/api/contact', {data});
  expect(limited.status()).toBe(429);
  expect(Number(limited.headers()['retry-after'])).toBeGreaterThan(0);
});

test('email provider acceptance and failure handling', async () => {
  const sender = {apiKey: 'test', from: 'sender@example.com', to: 'recipient@example.com'};
  const message = {name: 'Test Visitor', email: 'visitor@example.com', subject: 'Inquiry', message: 'This is a test message.'};
  const accepted = await deliverContact(sender, message, async (url, options) => {
    expect(url).toBe('https://api.resend.com/emails');
    expect(JSON.parse(String(options?.body))).toMatchObject({reply_to: message.email, to: [sender.to]});
    return Response.json({id: 'test-message-id'});
  });
  expect(accepted).toBe(true);
  expect(await deliverContact(sender, message, async () => Response.json({}, {status: 403}))).toBe(false);
  expect(await deliverContact(sender, message, async () => Response.json({}))).toBe(false);
});
