import PortfolioSection from '../sections/PortfolioSection';

export default function Portfolio() {
  return (
    <div className="pt-10 pb-20">
      <div className="text-center max-w-3xl mx-auto mb-10 px-4">
        <h1 className="text-4xl md:text-5xl font-display font-bold mb-6 text-[#1e3a5f]">Our <span className="text-orange-500">Portfolio</span></h1>
        <p className="text-slate-500 font-medium text-lg">A showcase of our precision-engineered embroidery files and vector art conversions.</p>
      </div>
      <PortfolioSection />
    </div>
  );
}
