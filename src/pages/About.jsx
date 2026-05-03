export default function About() {
  return (
    <div className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-6 text-[#1e3a5f]">
            Precision Engineers of <span className="text-orange-500">Thread</span> and <span className="text-orange-500">Vector</span>
          </h1>
          <p className="text-slate-700 font-medium text-lg leading-relaxed mb-6">
            Nova Digitizing was founded with a single mission: to eliminate the friction in embroidery and printing production by providing flawless digital files.
          </p>
          <p className="text-slate-600 font-medium leading-relaxed mb-8">
            We understand that a bad digitizing file means wasted garments, thread breaks, and unhappy customers. That's why our team of veteran digitizers manually processes every design, ensuring optimal pathing, underlay, and pull compensation for any fabric type.
          </p>
          
          <div className="grid grid-cols-2 gap-6">
            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm text-center">
              <div className="text-5xl font-display font-extrabold text-orange-500 mb-2">15+</div>
              <div className="text-sm font-bold tracking-wider uppercase text-slate-500">Years Experience</div>
            </div>
            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm text-center">
              <div className="text-5xl font-display font-extrabold text-orange-500 mb-2">1M+</div>
              <div className="text-sm font-bold tracking-wider uppercase text-slate-500">Files Delivered</div>
            </div>
          </div>
        </div>
        
        <div className="relative">
          <div className="absolute inset-0 bg-orange-100 blur-[100px] rounded-full pointer-events-none"></div>
          <img 
            src="https://images.unsplash.com/photo-1558008258-3256797b43f3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
            alt="Embroidery Machine" 
            className="w-full h-[600px] object-cover rounded-3xl relative z-10 border-4 border-white shadow-2xl"
          />
        </div>
      </div>
    </div>
  );
}
