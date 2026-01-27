import { Link } from 'react-router-dom';
import { Facebook, Twitter, Linkedin, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-footer text-footer-foreground">
      <div className="section-container py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

          {/* About */}
          <div>
            {/* Logo in white card */}
            <div className="mb-4">
              <div className="inline-flex items-center justify-center bg-white rounded-lg p-3 shadow-sm">
                <img
                  src="/LesRen logo.png"
                  alt="LesREN Logo"
                  className="w-16 h-16 object-contain"
                />
              </div>
            </div>

            <p className="text-footer-foreground/70 text-sm mb-4">
              Lesotho Research and Education Network – Connecting institutions for innovation and research.
            </p>

            <div className="flex gap-4">
              {/* <a
                href="#"
                className="text-footer-foreground/70 hover:text-accent transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a> */}
              {/* <a
                href="#"
                className="text-footer-foreground/70 hover:text-accent transition-colors"
                aria-label="Twitter"
              >
                <Twitter size={20} />
              </a> */}
              <a
  href="https://www.linkedin.com/company/108229002/"
  target="_blank"
  rel="noopener noreferrer"
  className="w-10 h-10 bg-primary text-primary-foreground rounded-lg flex items-center justify-center hover:bg-primary/90 transition-colors"
>
  <Linkedin className="w-5 h-5" />
</a>
<a
    href="mailto:lesothoren@gmail.com"
    className="w-10 h-10 text-footer-foreground/70 hover:text-accent flex items-center  rounded-lg transition-colors"
    aria-label="Email"
  >
    <Mail className="w-5 h-5" />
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
              <Link to="/privacy-policy" className="footer-link">Privacy Policy</Link>
              <Link to="/terms-of-service" className="footer-link">Terms of Service</Link>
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
          © 2026 LesREN. All rights reserved.
        </div>

        <div className="mt-4 text-center text-footer-foreground/40 text-sm">
          Designed by Impact School
        </div>
      </div>
    </footer>
  );
};

export default Footer;
