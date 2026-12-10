'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, Shield, X } from 'lucide-react';
import { useState } from 'react';
import { navigation } from '@/data/portfolio';

export function Brand() {
  return <Link className="brand" href="/" aria-label="Movigo home"><span><Shield size={21}/></span>MOVIGO<span className="brand-dot">.</span></Link>;
}

export function Header() {
  const path = usePathname();
  return <HeaderNavigation key={path} path={path}/>;
}

function HeaderNavigation({path}: {path: string}) {
  const [open, setOpen] = useState(false);
  return <header className="site-header"><div className="wrap header-inner">
    <Brand/>
    <button className="menu-button icon-button" type="button" aria-expanded={open} aria-controls="navigation" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
    <nav className={open ? 'nav open' : 'nav'} id="navigation" aria-label="Main navigation">
      {navigation.map(([label, href]) => <Link href={href} key={href} onClick={() => setOpen(false)} aria-current={path === href ? 'page' : path.startsWith(href + '/') ? 'location' : undefined}>{label}</Link>)}
    </nav>
    <Link href="/contact" className="header-contact"><span className="status-dot"/> Get in touch</Link>
  </div></header>;
}

export function Footer() {
  return <footer className="site-footer"><div className="wrap footer-inner"><Brand/><p>Cybersecurity · Networking · Cloud</p><Link href="/contact">Contact Movigo</Link></div></footer>;
}
