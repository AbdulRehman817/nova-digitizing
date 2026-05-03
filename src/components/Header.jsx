import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header>
      <nav className="fixed w-full bg-white shadow-sm z-50">
        <div className="flex justify-between items-center px-6 lg:px-10 py-4">
          <Link to="/">
            <img 
              alt="logo" 
              width="140" 
              height="140" 
              src="/logo-transparent.png" 
            />
          </Link>
          
          <ul className="hidden lg:flex gap-8">
            <li><Link className="text-sm font-medium text-primary/80 hover:text-secondary transition" to="/">Home</Link></li>
            <li><Link className="text-sm font-medium text-primary/80 hover:text-secondary transition" to="/services">Services</Link></li>
            <li><Link className="text-sm font-medium text-primary/80 hover:text-secondary transition" to="/about">About Us</Link></li>
            <li><Link className="text-sm font-medium text-primary/80 hover:text-secondary transition" to="/portfolio">Portfolio</Link></li>
            <li><Link className="text-sm font-medium text-primary/80 hover:text-secondary transition" to="/pricing">Pricing</Link></li>
            <li><Link className="text-sm font-medium text-primary/80 hover:text-secondary transition" to="/contact">Contact Us</Link></li>
            <li><Link className="text-sm font-medium text-primary/80 hover:text-secondary transition" to="/order">Order Now</Link></li>
          </ul>

          <div className="hidden lg:block">
            <Link to="/contact">
              <button className="bg-cta text-white px-6 py-3 rounded-lg shadow-sm cursor-pointer hover:bg-cta/90 transition">
                Get a Quote
              </button>
            </Link>
          </div>

          <button className="lg:hidden" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X className="w-7 h-7 text-primary" /> : <Menu className="w-7 h-7 text-primary" />}
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`lg:hidden transition-all duration-300 overflow-hidden ${isOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}>
          <ul className="flex flex-col items-center gap-6 py-6 bg-white shadow-md">
            <li><Link onClick={() => setIsOpen(false)} className="text-base font-medium text-primary hover:text-secondary transition" to="/">Home</Link></li>
            <li><Link onClick={() => setIsOpen(false)} className="text-base font-medium text-primary hover:text-secondary transition" to="/services">Services</Link></li>
            <li><Link onClick={() => setIsOpen(false)} className="text-base font-medium text-primary hover:text-secondary transition" to="/about">About Us</Link></li>
            <li><Link onClick={() => setIsOpen(false)} className="text-base font-medium text-primary hover:text-secondary transition" to="/portfolio">Portfolio</Link></li>
            <li><Link onClick={() => setIsOpen(false)} className="text-base font-medium text-primary hover:text-secondary transition" to="/pricing">Pricing</Link></li>
            <li><Link onClick={() => setIsOpen(false)} className="text-base font-medium text-primary hover:text-secondary transition" to="/contact">Contact Us</Link></li>
            <li><Link onClick={() => setIsOpen(false)} className="text-base font-medium text-primary hover:text-secondary transition" to="/order">Order Now</Link></li>
            <Link onClick={() => setIsOpen(false)} to="/contact">
              <button className="bg-cta text-white px-6 py-3 rounded-lg mt-4 cursor-pointer hover:bg-cta/90 transition">
                Get a Quote
              </button>
            </Link>
          </ul>
        </div>
      </nav>
    </header>
  );
}
