'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { NAV_ITEMS } from '@/lib/navItems';

export default function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    if (!isHome) {
      setIsScrolled(false);
      return;
    }

    const navbar = document.querySelector('#navbar');
    const navbarHeight = navbar?.getBoundingClientRect().height ?? 0;

    const handleScroll = () => {
      setIsScrolled(window.scrollY > navbarHeight);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isHome]);

  return (
    <nav
      id="navbar"
      className={`${isHome && isScrolled ? 'navbar--out' : ''} ${!isHome ? 'navbar--solid' : ''}`}
    >
      <div className={`navbar__logo ${isHome && isScrolled ? 'logo--out' : ''}`}>
        <Image
          src="/img/title_logo.png"
          className="title_logo"
          alt="풍무 해링턴"
          width={40}
          height={40}
        />
        <Link href="/" className="navbar__title">
          풍무 해링턴 플레이스
        </Link>
      </div>
      <ul className="navbar__menu">
        {NAV_ITEMS.map((item) => {
          const isActive =
            item.href === '/'
              ? pathname === '/'
              : pathname.startsWith(item.href);

          return (
            <li key={item.href} className="navbar__menu-item">
              <Link
                href={item.href}
                className={isActive ? 'navbar__link navbar__link--active' : 'navbar__link'}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
