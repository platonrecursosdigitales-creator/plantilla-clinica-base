import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { siteConfig } from '../../site.config';
import { Button } from '../ui/Button';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on link click
  const handleNavClick = () => setIsOpen(false);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 100, damping: 20 }}
      className={`
        fixed top-0 left-0 right-0 z-50
        transition-all duration-300
        ${scrolled
          ? 'bg-white/95 backdrop-blur-lg shadow-lg shadow-navy/5 py-2'
          : 'bg-transparent py-4'
        }
      `}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#inicio" className="flex items-center gap-3 group" onClick={handleNavClick}>
            <img
              src={siteConfig.logo}
              alt={siteConfig.brandName}
              className="h-12 w-12 rounded-full object-cover transition-transform group-hover:scale-105"
            />
            <div className="hidden sm:block">
              <span className={`font-black text-lg leading-tight block transition-colors ${scrolled ? 'text-navy' : 'text-white'}`}>
                Dental<span className={`transition-colors ${scrolled ? 'text-electric' : 'text-aqua'}`}>Pro</span>
              </span>
              <span className={`text-[10px] font-semibold uppercase tracking-widest transition-colors ${scrolled ? 'text-navy/50' : 'text-white/60'}`}>
                group
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {siteConfig.nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`
                  px-3 py-2 text-sm font-semibold rounded-lg
                  transition-all duration-200
                  ${scrolled
                    ? 'text-navy/70 hover:text-electric hover:bg-electric/5'
                    : 'text-white/80 hover:text-white hover:bg-white/10'
                  }
                `}
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <Button
              variant="primary"
              size="sm"
              href={siteConfig.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {siteConfig.cta.primary}
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`
              lg:hidden p-2 rounded-xl transition-colors
              ${scrolled
                ? 'text-navy hover:bg-navy/5'
                : 'text-white hover:bg-white/10'
              }
            `}
            aria-label="Menú de navegación"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="lg:hidden bg-white/98 backdrop-blur-xl border-t border-gray-soft/30 overflow-hidden"
          >
            <div className="max-w-7xl mx-auto px-4 py-6 space-y-1">
              {siteConfig.nav.map((item, i) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={handleNavClick}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="block px-4 py-3 text-navy font-semibold rounded-xl hover:bg-electric/5 hover:text-electric transition-colors"
                >
                  {item.label}
                </motion.a>
              ))}
              <div className="pt-4 space-y-3">
                <Button
                  variant="primary"
                  size="md"
                  href={siteConfig.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full text-center"
                  onClick={handleNavClick}
                >
                  {siteConfig.cta.primary}
                </Button>
                <Button
                  variant="call"
                  size="md"
                  href={siteConfig.phoneHref}
                  className="w-full text-center"
                  onClick={handleNavClick}
                >
                  {siteConfig.cta.call} — {siteConfig.phoneDisplay}
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
