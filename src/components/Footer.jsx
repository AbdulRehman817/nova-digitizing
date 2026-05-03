import { Link } from 'react-router-dom';
import { Mail, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-primary/95 flex flex-col py-10 justify-center px-10">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-y-10 md:gap-y-0 gap-x-10">
        <div>
          <img 
            alt="Nova Digitizing" 
            width="150" 
            height="150" 
            src="/logo-transparent.png" 
          />
          <p className="text-white-background/50 text-sm mt-4">
            Premium embroidery digitizing and vector art services trusted by businesses worldwide.
          </p>
        </div>
        <div>
          <h3 className="text-white-background/80 font-semibold text-base mb-5">Quick Links</h3>
          <ul className="text-white-background/70 flex flex-col gap-y-2">
            <li><Link className="hover:text-white transition-colors" to="/services">Services</Link></li>
            <li><Link className="hover:text-white transition-colors" to="/portfolio">Portfolio</Link></li>
            <li><Link className="hover:text-white transition-colors" to="/pricing">Pricing</Link></li>
            <li><Link className="hover:text-white transition-colors" to="/about">About Us</Link></li>
            <li><Link className="hover:text-white transition-colors" to="/contact">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="text-white-background/80 font-semibold text-base mb-5">Contact </h3>
          <ul className="text-white-background/70 flex flex-col gap-y-3">
            <li className="flex items-center gap-x-2 text-sm">
              <Mail className="w-4 h-4" />
              <a className="hover:text-white transition-colors" href="mailto:info@novadigitizing.com">info@novadigitizing.com</a>
            </li>
            <li className="flex items-center gap-x-2 text-sm">
              <Phone className="w-4 h-4" />
              <a className="hover:text-white transition-colors" href="tel:+15551234567">+1 (555) 123-4567</a>
            </li>
          </ul>
        </div>
      </div>
      <hr className="text-white-background/10 mt-10" />
      <p className="text-white-background/50 text-sm mt-5 text-center">
        © 2026 Nova Digitizing. All rights reserved.
      </p>
    </footer>
  );
}
