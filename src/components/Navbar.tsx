import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const navItems = [
  { label: 'Mission', href: '#about' },
  { label: 'Domains', href: '#domains' },
  { label: 'Eligibility', href: '#eligibility' },
  { label: 'Register', href: '#registration' },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'border-b border-slate-200 bg-white/90 py-3 backdrop-blur-xl' : 'py-5'
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 md:px-8">
          <a href="#" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-slate-200 bg-white shadow-sm">
              <img src="/gdg logo.png" alt="GDG Logo" className="h-8 w-8 object-contain" />
            </div>
            <div className="hidden sm:block">
              <span className="block text-sm font-semibold text-slate-900">GDG On Campus</span>
              <span className="block text-xs text-slate-500">KARE</span>
            </div>
          </a>

          <div className="md:hidden absolute left-1/2 -translate-x-1/2">
            <img src="/group 2b.png" alt="GDG Logo" className="h-12 object-contain" />
          </div>

          <div className="hidden items-center gap-8 md:flex">
            {navItems.map((item) => (
              <a key={item.label} href={item.href} className="text-sm font-medium text-slate-600 transition-colors hover:text-primary">
                {item.label}
              </a>
            ))}
          </div>

          <a href="#registration" className="hidden rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition-all hover:border-primary hover:text-primary md:inline-flex">
            Join Now
          </a>

          <button className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white md:hidden" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X className="h-5 w-5 text-slate-700" /> : <Menu className="h-5 w-5 text-slate-700" />}
          </button>
        </div>
      </motion.nav>

      <motion.div className={`fixed inset-0 z-40 bg-white/95 backdrop-blur-xl md:hidden ${isMobileMenuOpen ? 'pointer-events-auto' : 'pointer-events-none'}`} initial={false} animate={{ opacity: isMobileMenuOpen ? 1 : 0 }}>
        <div className="flex h-full flex-col items-center justify-center gap-8">
          {navItems.map((item, index) => (
            <motion.a key={item.label} href={item.href} className="text-2xl font-semibold text-slate-800" initial={{ opacity: 0, y: 20 }} animate={{ opacity: isMobileMenuOpen ? 1 : 0, y: isMobileMenuOpen ? 0 : 20 }} transition={{ delay: index * 0.08 }} onClick={() => setIsMobileMenuOpen(false)}>
              {item.label}
            </motion.a>
          ))}
          <motion.a href="#registration" className="google-button mt-4" initial={{ opacity: 0, y: 20 }} animate={{ opacity: isMobileMenuOpen ? 1 : 0, y: isMobileMenuOpen ? 0 : 20 }} transition={{ delay: 0.32 }} onClick={() => setIsMobileMenuOpen(false)}>
            Join Now
          </motion.a>
        </div>
      </motion.div>
    </>
  );
};

export default Navbar;
