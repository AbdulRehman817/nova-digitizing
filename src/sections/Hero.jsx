import { Link } from 'react-router-dom';
import { CircleCheckBig } from 'lucide-react';

export default function Hero() {
  return (
    <div className="mt-20">
      <section className="bg-white-background flex flex-col lg:flex-row justify-center items-center py-10 px-6 lg:px-0">
        <div className="w-full lg:w-1/2 lg:ml-10 flex flex-col gap-4 text-center lg:text-left">
          <h1 className="font-heading text-4xl lg:text-5xl font-bold text-primary leading-tight">
            Premium Embroidery Digitizing & Vector Art Services
          </h1>
          <p className="font-body text-lg text-primary/80">
            Transform your logos, artwork, and designs into production-ready embroidery files with unmatched precision, fast turnaround, and professional stitch quality.
          </p>
          <p className="font-body text-lg text-primary/80">
            We specialize in embroidery digitizing, vector art conversion, 3D puff designs, cap digitizing, jacket back digitizing, and custom patch services.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 font-body my-5 justify-center lg:justify-start">
            <Link to="/contact">
              <button className="bg-cta text-white w-full sm:w-fit px-6 py-3 font-body rounded-xl transition-all duration-150 cursor-pointer shadow-sm hover:scale-105 hover:bg-cta/90 border-cta border-2 mt-2 sm:mt-5">
                Get A Free Quote
              </button>
            </Link>
            <Link to="/order">
              <button className="bg-white text-primary w-full sm:w-fit px-6 py-3 font-body rounded-xl transition-all duration-150 cursor-pointer shadow-sm hover:scale-105 hover:bg-primary hover:text-white border-primary border-2 mt-2 sm:mt-5">
                Order Now
              </button>
            </Link>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 font-body my-5 justify-center lg:justify-start">
            <span className="flex items-center justify-center gap-2 text-secondary">
              <CircleCheckBig className="w-5 h-5" /> Fast Delivery
            </span>
            <span className="flex items-center justify-center gap-2 text-secondary">
              <CircleCheckBig className="w-5 h-5" /> Quality Guaranteed
            </span>
            <span className="flex items-center justify-center gap-2 text-secondary">
              <CircleCheckBig className="w-5 h-5" /> Unlimited Revisions
            </span>
          </div>
        </div>
        <div className="w-full lg:w-1/2 flex justify-center mt-10 lg:mt-2">
          <img 
            alt="Hero" 
            width="450" 
            height="450" 
            className="shadow-2xl p-5 rounded-2xl bg-white" 
            src="/hero/home-hero.png" 
          />
        </div>
      </section>
    </div>
  );
}
