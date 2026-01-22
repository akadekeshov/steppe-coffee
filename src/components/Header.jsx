const navLinks = [
  { label: 'О нас', href: '#' },
  { label: 'Услуги', href: '#' },
  { label: 'Проекты', href: '#' },
  { label: 'Шоу кейсы', href: '#' },
];

function Header() {
  return (
    <header className="px-4 pt-4 md:px-10">
      <div className="mx-auto flex max-w-6xl items-center justify-between rounded-full bg-[#f7f2e1] px-4 py-3 shadow-sm md:px-8">
        <div className="flex items-center gap-3">
          <img
            src="/steppe/favicon.ico"
            alt="Circle"
            className="h-10 w-10 rounded-full bg-white p-1"
          />
          <div className="text-xs font-semibold uppercase leading-tight tracking-wide">
            CIRCLE
            <span className="block text-[10px] font-normal normal-case">
              creative buro
            </span>
          </div>
        </div>

        <nav className="hidden items-center gap-8 text-sm font-medium text-[#2c2c2c] md:flex">
          {navLinks.map((link) => (
            <a key={link.label} href={link.href} className="hover:text-black">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button className="hidden rounded-full border border-[#2c2c2c] px-4 py-2 text-xs font-semibold uppercase md:inline-flex">
            рус
          </button>
          <button className="rounded-full bg-[#ff4d2a] px-4 py-2 text-xs font-semibold text-white md:px-6">
            Связаться с нами
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
