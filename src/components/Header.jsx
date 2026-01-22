import { useState } from 'react';

const navLinks = [
  { label: 'О нас', href: '#' },
  { label: 'Услуги', href: '#' },
  { label: 'Проекты', href: '#' },
  { label: 'Шоу кейсы', href: '#' },
];

function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="px-3 pt-3 md:px-10">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 rounded-full bg-[#f7f2e1] px-4 py-3 shadow-sm md:flex-nowrap md:gap-6 md:px-8">
        <div className="flex items-center gap-3">
          <img
            src="/steppe/favicon.ico"
            alt="Circle"
            className="h-9 w-9 rounded-full bg-white p-1 md:h-10 md:w-10"
          />
          <div className="text-[11px] font-semibold uppercase leading-tight tracking-wide md:text-xs">
            CIRCLE
            <span className="block text-[10px] font-normal normal-case">
              creative buro
            </span>
          </div>
        </div>

        <button
          type="button"
          className="rounded-full border border-[#2c2c2c] px-3 py-1.5 text-[10px] font-semibold uppercase md:hidden"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-controls="mobile-nav"
        >
          Меню
        </button>

        <nav className="hidden items-center gap-8 text-sm font-medium text-[#2c2c2c] md:flex">
          {navLinks.map((link) => (
            <a key={link.label} href={link.href} className="hover:text-black">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <button className="rounded-full border border-[#2c2c2c] px-4 py-2 text-xs font-semibold uppercase">
            рус
          </button>
          <button className="rounded-full bg-[#ff4d2a] px-6 py-2 text-xs font-semibold text-white">
            Связаться с нами
          </button>
        </div>
      </div>

      {isOpen && (
        <div
          id="mobile-nav"
          className="mx-auto mt-3 flex max-w-6xl flex-col gap-3 rounded-2xl bg-[#f7f2e1] px-4 py-4 text-sm font-medium text-[#2c2c2c] md:hidden"
        >
          {navLinks.map((link) => (
            <a key={link.label} href={link.href} className="hover:text-black">
              {link.label}
            </a>
          ))}
          <div className="flex items-center gap-3 pt-2">
            <button className="rounded-full border border-[#2c2c2c] px-4 py-2 text-xs font-semibold uppercase">
              рус
            </button>
            <button className="rounded-full bg-[#ff4d2a] px-4 py-2 text-xs font-semibold text-white">
              Связаться с нами
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

export default Header;

