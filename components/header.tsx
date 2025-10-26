'use client';

import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const menuRef = useRef<HTMLUListElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  // Close menu when route changes
  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isMenuOpen) {
        setIsMenuOpen(false);
        toggleRef.current?.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isMenuOpen]);

  // Focus management
  useEffect(() => {
    if (isMenuOpen && menuRef.current) {
      const firstLink = menuRef.current.querySelector('a');
      firstLink?.focus();
    }
  }, [isMenuOpen]);

  const handleToggle = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleLinkClick = () => {
    setIsMenuOpen(false);
  };

  const isCurrentPage = (href: string) => {
    return pathname === href;
  };

  return (
    <header className={isMenuOpen ? "header open" : "header"} role="banner">
      <button 
        ref={toggleRef}
        className="menu-toggle" 
        aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={isMenuOpen}
        aria-controls="main-navigation"
        onClick={handleToggle}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleToggle();
          }
        }}
      >
        <span></span>
      </button>
      <nav role="navigation" aria-label="Main navigation">
        <ul 
          ref={menuRef}
          id="main-navigation"
          className="nav-links"
          role="menubar"
        >
          <li className="text-center" role="none">
            <Link 
              className={`lexend-700 text-3xl text-black focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded-md px-2 py-1 ${
                isCurrentPage('/') ? 'aria-current-page' : ''
              }`}
              onClick={handleLinkClick}
              href="/"
              role="menuitem"
              aria-current={isCurrentPage('/') ? 'page' : undefined}
              tabIndex={isMenuOpen ? 0 : -1}
            >
              Home
            </Link>
          </li>
          <li className="text-center" role="none">
            <Link 
              className={`lexend-700 text-3xl text-black focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded-md px-2 py-1 ${
                isCurrentPage('/about') ? 'aria-current-page' : ''
              }`}
              onClick={handleLinkClick}
              href="/about"
              role="menuitem"
              aria-current={isCurrentPage('/about') ? 'page' : undefined}
              tabIndex={isMenuOpen ? 0 : -1}
            >
              About
            </Link>
          </li>
          <li className="text-center" role="none">
            <Link 
              className={`lexend-700 text-3xl text-black focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded-md px-2 py-1 ${
                isCurrentPage('/stories') ? 'aria-current-page' : ''
              }`}
              onClick={handleLinkClick}
              href="/stories"
              role="menuitem"
              aria-current={isCurrentPage('/stories') ? 'page' : undefined}
              tabIndex={isMenuOpen ? 0 : -1}
            >
              Stories
            </Link>
          </li>
          <li className="text-center" role="none">
            <Link 
              className={`lexend-700 text-3xl text-black focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded-md px-2 py-1 ${
                isCurrentPage('/sde') ? 'aria-current-page' : ''
              }`}
              onClick={handleLinkClick}
              href="/sde"
              role="menuitem"
              aria-current={isCurrentPage('/sde') ? 'page' : undefined}
              tabIndex={isMenuOpen ? 0 : -1}
            >
              SDE
            </Link>
          </li>
          <li className="text-center" role="none">
            <Link 
              className={`lexend-700 text-3xl text-black focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded-md px-2 py-1 ${
                isCurrentPage('/ai') ? 'aria-current-page' : ''
              }`}
              onClick={handleLinkClick}
              href="/ai"
              role="menuitem"
              aria-current={isCurrentPage('/ai') ? 'page' : undefined}
              tabIndex={isMenuOpen ? 0 : -1}
            >
              AI
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
