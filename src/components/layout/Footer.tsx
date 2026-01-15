import { Link } from 'react-router-dom';
import { Facebook, Twitter, Linkedin, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-footer text-footer-foreground">
      <div className="section-container py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

          {/* About */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              {/* Logo Image from public folder */}
              <img 
                src="/LesRen logo.png" 
                alt="LesREN Logo" 
                className="w-20 h-20 object-contain"
              />
              {/* <span className="font-bold text-xl">LesREN</span> */}
            </div>
            <p className="text-footer-foreground/70 text-sm mb-4">
              Lesotho Research and Education Network - Connecting institutions for innovation and research.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-footer-foreground/70 hover:text-accent transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-footer-foreground/70 hover:text-accent transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-footer-foreground/70 hover:text-accent transition-colors">
                <Linkedin size={20} />
              </a>
              <a href="#" className="text-footer-foreground/70 hover:text-accent transition-colors">
                <Mail size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <nav className="flex flex-col gap-2">
              <Link to="/about" className="footer-link">About Us</Link>
              <Link to="/services" className="footer-link">Services</Link>
              <Link to="/membership" className="footer-link">Membership</Link>
              <Link to="/news" className="footer-link">News & Events</Link>
              <Link to="/contact" className="footer-link">Contact</Link>
            </nav>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-semibold mb-4">Resources</h4>
            <nav className="flex flex-col gap-2">
              <Link to="/stakeholders" className="footer-link">Stakeholders</Link>
              <Link to="/challenges" className="footer-link">Challenges</Link>
              <Link to="/executive" className="footer-link">Executive Committee</Link>
              <a href="#" className="footer-link">Privacy Policy</a>
              <a href="#" className="footer-link">Terms of Service</a>
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Contact Us</h4>
            <div className="text-footer-foreground/70 text-sm space-y-2">
              <p>C/O Department of Science, Technology and Innovation</p>
              <p>Post Office Building, Floor 8</p>
              <p>Maseru 100</p>
              <p>Phone: +266-5994-5175</p>
              <p>Alternate: +266-5662-6984</p>
              <p>Email: lesothoren@gmail.com</p>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="border-t border-footer-foreground/10 mt-8 pt-8 text-center text-footer-foreground/60 text-sm">
          <p>© 2026 LesREN. All rights reserved.</p>
        </div>

        <div className="mt-4 pt-4 text-center text-footer-foreground/40 text-sm">
          <p>Designed by Impact School</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
