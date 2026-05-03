import { Link } from 'react-router-dom';

export default function Solutions() {
  return (
    <section className="bg-white-background grid grid-cols-1 lg:grid-cols-2 px-6 lg:px-10 py-20 gap-x-10 items-center">
      <div className="flex justify-center w-full">
        <img 
          alt="explore-services" 
          width="650" 
          height="650" 
          className="rounded-2xl shadow-xl mb-5 lg:mb-0 w-full object-cover max-w-[650px]" 
          src="/explore.jpg" 
        />
      </div>
      <div className="flex flex-col">
        <h1 className="main-heading">Professional Digitizing <br className="hidden lg:block"/> Solutions for Every Industry</h1>
        <p className="text-primary/80 text-lg font-body mt-4 text-center lg:text-start">
          We help brands, embroidery shops, and businesses convert artwork into machine-ready embroidery files with perfect stitch accuracy. Whether you need a simple logo or a complex multi-color design, our team delivers flawless results every time.
        </p>
        <Link to="/services" className="w-full lg:w-fit">
          <button className="bg-cta text-white w-full lg:w-fit px-6 py-3 font-body rounded-xl transition-all duration-150 cursor-pointer shadow-sm hover:scale-105 hover:bg-cta/90 border-cta border-2 mt-5">
            Explore Services
          </button>
        </Link>
      </div>
    </section>
  );
}
