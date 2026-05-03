import { Link } from 'react-router-dom';

export default function PortfolioSection() {
  return (
    <section className="flex flex-col items-center bg-white-background py-20 px-4">
      <h1 className="main-heading text-center">Recent Work & Portfolio</h1>
      <p className="text-primary/80 text-lg font-body mt-4 text-center max-w-2xl">
        Showcase of high-quality embroidery digitizing and vector art work.
      </p>
      
      <div className="grid w-full max-w-6xl grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 my-10 min-h-[600px]">
        <div className="relative w-full h-[250px] sm:h-[300px] lg:h-full lg:row-span-2">
          <img 
            alt="Portfolio 3" 
            className="object-cover rounded-2xl w-full h-full absolute inset-0" 
            src="/portfolio/portfolio3.jpg" 
          />
        </div>
        <div className="relative w-full h-[200px] sm:h-[250px]">
          <img 
            alt="Portfolio 1" 
            className="object-cover rounded-2xl w-full h-full absolute inset-0" 
            src="/portfolio/portfolio1.jpg" 
          />
        </div>
        <div className="relative w-full h-[250px] sm:h-[300px] lg:h-full lg:row-span-2">
          <img 
            alt="Portfolio 4" 
            className="object-cover rounded-2xl w-full h-full absolute inset-0" 
            src="/portfolio/portfolio4.jpg" 
          />
        </div>
        <div className="relative w-full h-[200px] sm:h-[250px]">
          <img 
            alt="Portfolio 2" 
            className="object-cover rounded-2xl w-full h-full absolute inset-0" 
            src="/portfolio/portfolio2.jpg" 
          />
        </div>
      </div>
      
      <Link to="/portfolio">
        <button className="bg-cta text-white w-fit px-6 py-3 font-body rounded-xl transition-all duration-150 cursor-pointer shadow-sm hover:scale-105 hover:bg-cta/90 border-cta border-2 mt-5">
          View All Portfolio
        </button>
      </Link>
    </section>
  );
}
