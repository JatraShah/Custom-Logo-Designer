import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { brandData, navItems } from '../data/siteData';

export default function Navbar() {
  const { pathname, hash } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const activeId = (() => {
    if (pathname === '/contact-us' || hash === '#contact-us') return 'contact-us';
    if (pathname === '/about-us') return 'about-us';
    if (pathname === '/faqs') return 'faqs';
    if (pathname === '/portfolio') return 'portfolio';
    if (pathname === '/pricing') return 'pricing';
    if (pathname === '/start-a-project') return 'start-a-project';
    const matchedSection = navItems.find(
      (item) => item.sectionId && `#${item.sectionId}` === hash,
    );
    return matchedSection ? matchedSection.id : 'home';
  })();

  const handleItemClick = (item) => {
    setMenuOpen(false);
    if (item.sectionId) {
      const element = document.getElementById(item.sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white">
      <div className="mx-auto flex min-h-[68px] w-[calc(100%-40px)] flex-wrap items-center justify-between gap-[clamp(16px,1.667vw,32px)] py-[10px] lg:min-h-[clamp(60px,4.479vw,86px)] lg:w-[min(1432px,74.5833vw)] lg:flex-nowrap lg:py-0">
        <Link
          to={brandData.homeTo}
          className="inline-flex shrink-0 items-center no-underline"
          aria-label={brandData.homeAriaLabel}
          onClick={() => handleItemClick(navItems[0])}
        >
          <img
            src={brandData.logo}
            alt={brandData.logoAlt}
            className="block h-[44px] w-auto object-contain lg:h-[clamp(42px,3.333vw,64px)]"
            width={295}
            height={64}
          />
        </Link>

        <button
          type="button"
          className="inline-flex h-10 w-10 cursor-pointer flex-col justify-center gap-[5px] rounded-brand-md border border-brand-border-light bg-transparent p-2 lg:hidden"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span className="block h-[2px] w-full rounded-[1px] bg-brand-dark" />
          <span className="block h-[2px] w-full rounded-[1px] bg-brand-dark" />
          <span className="block h-[2px] w-full rounded-[1px] bg-brand-dark" />
        </button>

        <nav
          id="primary-navigation"
          className={`${
            menuOpen ? 'block' : 'hidden'
          } flex-[1_0_100%] pb-4 lg:flex lg:flex-[0_1_clamp(540px,43.4375vw,834px)] lg:justify-end lg:pb-0`}
          aria-label="Primary Navigation"
        >
          <ul className="m-0 flex w-full list-none flex-col items-start gap-3 p-0 lg:flex-row lg:items-center lg:justify-between lg:gap-[clamp(10px,1.04vw,20px)]">
            {navItems.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li
                  key={item.id}
                  className={`flex shrink-0 items-center lg:h-[clamp(20px,1.354vw,26px)] ${
                    item.id === 'home' ? 'lg:min-w-[clamp(60px,4.6875vw,90px)]' : ''
                  }`}
                >
                  <Link
                    to={item.to}
                    className={`inline-flex h-6 items-center gap-[clamp(4px,0.3125vw,6px)] whitespace-nowrap font-brand text-[15px] font-normal leading-none tracking-[-0.02em] uppercase no-underline transition-colors duration-200 hover:text-brand-accent focus-visible:text-brand-accent focus-visible:outline-none lg:h-[clamp(20px,1.354vw,26px)] lg:text-[clamp(12px,0.9375vw,18px)] ${
                      isActive ? 'text-brand-primary' : 'text-brand-secondary'
                    }`}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => handleItemClick(item)}
                  >
                    {isActive && (
                      <span
                        className="inline-block h-[2px] w-3 shrink-0 bg-brand-accent"
                        aria-hidden="true"
                      />
                    )}
                    <span>{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
