import { Link } from 'react-router-dom';

export default function BottomCTA() {
  return (
    <section className="bg-primary text-white-background flex flex-col items-center py-20 px-6 gap-y-5 justify-center text-center">
      <h1 className="text-3xl md:text-4xl text-white-background font-heading font-bold max-w-3xl leading-tight">
        Ready to Transform Your Design into Perfect Embroidery?
      </h1>
      <p className="text-lg md:text-xl text-white-background/90 py-5">
        Upload your artwork today and get premium digitized files fast.
      </p>
      <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-x-5 w-full sm:w-auto">
        <Link to="/contact" className="w-full sm:w-auto">
          <button className="bg-cta text-white w-full sm:w-fit px-8 py-4 font-body font-medium rounded-xl transition-all duration-150 cursor-pointer shadow-sm hover:scale-105 hover:bg-cta/90 border-cta border-2">
            Get a Quote
          </button>
        </Link>
        <Link to="/contact" className="w-full sm:w-auto">
          <button className="border border-white-background text-white-background w-full sm:w-fit px-8 py-4 font-body font-medium rounded-xl shadow-sm hover:scale-105 hover:bg-white/10 transition-all duration-300">
            Contact Us
          </button>
        </Link>
      </div>
    </section>
  );
}
