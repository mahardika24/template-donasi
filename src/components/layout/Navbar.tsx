import { NavLink } from 'react-router-dom';
import { Home, ArrowDownCircle, ArrowUpCircle } from 'lucide-react';

const Navbar = () => {
  const navItems = [
    { to: '/', icon: Home, label: 'Beranda' },
    { to: '/income', icon: ArrowDownCircle, label: 'Uang Masuk' },
    { to: '/expenses', icon: ArrowUpCircle, label: 'Pengeluaran' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-card/95 backdrop-blur-sm md:top-0 md:bottom-auto">
      <div className="container mx-auto">
        <div className="flex items-center justify-around py-2 md:justify-start md:gap-8 md:py-4">
          <div className="hidden md:block">
            <h1 className="text-lg font-bold">Transparansi Donasi</h1>
          </div>
          <div className="flex items-center justify-around w-full md:w-auto md:gap-2">
            {navItems.map(({ to, icon: Icon, label }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `flex flex-col items-center gap-1 px-4 py-2 rounded-lg transition-colors md:flex-row md:gap-2 ${
                    isActive
                      ? 'text-primary font-medium bg-accent'
                      : 'text-muted-foreground hover:text-foreground hover:bg-accent/50'
                  }`
                }
              >
                <Icon className="h-5 w-5" />
                <span className="text-xs md:text-sm">{label}</span>
              </NavLink>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
