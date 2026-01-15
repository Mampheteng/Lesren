import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Membership', path: '/membership' },
    { name: 'News & Events', path: '/news' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="bg-white text-black sticky top-0 z-50 border-b">
      <div className="section-container">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <img
              src="/LesRen logo.png"
              alt="LesREN Logo"
              className="h-24 w-auto"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`nav-link text-black hover:text-accent ${
                  isActive(link.path) ? 'text-accent font-semibold' : ''
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              to="/stakeholders"
              className={`nav-link text-black hover:text-accent ${
                isActive('/stakeholders') ? 'text-accent font-semibold' : ''
              }`}
            >
              Stakeholders
            </Link>

            <Link
              to="/challenges"
              className={`nav-link text-black hover:text-accent ${
                isActive('/challenges') ? 'text-accent font-semibold' : ''
              }`}
            >
              Challenges
            </Link>

            {/* Join Button (KEEP GREEN) */}
            <Button
              asChild
              size="sm"
              className="bg-accent text-accent-foreground hover:bg-accent/90"
            >
              <Link to="/membership">Join</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-black"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden py-4 border-t border-border">
            <nav className="flex flex-col gap-3">

              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`nav-link py-2 text-black hover:text-accent ${
                    isActive(link.path) ? 'text-accent font-semibold' : ''
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}

              <Link
                to="/stakeholders"
                className="nav-link py-2 text-black hover:text-accent"
                onClick={() => setIsMenuOpen(false)}
              >
                Stakeholders
              </Link>

              <Link
                to="/challenges"
                className="nav-link py-2 text-black hover:text-accent"
                onClick={() => setIsMenuOpen(false)}
              >
                Challenges
              </Link>

              <div className="flex gap-3 pt-4">
                <Button
                  asChild
                  size="sm"
                  className="bg-accent text-accent-foreground hover:bg-accent/90"
                >
                  <Link to="/membership" onClick={() => setIsMenuOpen(false)}>
                    Join
                  </Link>
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
