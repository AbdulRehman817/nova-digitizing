import { UploadCloud, Zap } from 'lucide-react';

export default function Order() {
  return (
    <div className="py-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-display font-bold mb-6 text-[#1e3a5f]">Upload <span className="text-orange-500">Design</span></h1>
        <p className="text-slate-600 font-medium text-lg">Submit your artwork and get production-ready files in hours.</p>
      </div>

      <div className="bg-white p-8 md:p-12 rounded-[2rem] border border-slate-200 shadow-xl">
        <form className="space-y-10">
          
          <div className="space-y-6">
            <h3 className="text-2xl font-display font-bold text-[#1e3a5f] flex items-center gap-3">
              <span className="w-10 h-10 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center text-sm border border-orange-200">1</span>
              Project Details
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
              <div>
                <label className="block text-xs font-bold font-display uppercase tracking-wider text-slate-500 mb-2">Design Name</label>
                <input type="text" className="w-full bg-slate-50 border-2 border-slate-200 rounded-xl text-slate-900 px-4 py-3.5 focus:outline-none focus:border-orange-500 focus:bg-white transition-all font-medium" placeholder="e.g. Corporate Logo Left Chest" />
              </div>
              <div>
                <label className="block text-xs font-bold font-display uppercase tracking-wider text-slate-500 mb-2">Service Type</label>
                <select className="w-full bg-slate-50 border-2 border-slate-200 rounded-xl text-slate-900 px-4 py-3.5 focus:outline-none focus:border-orange-500 focus:bg-white transition-all font-medium appearance-none cursor-pointer">
                  <option>Embroidery Digitizing</option>
                  <option>Vector Art Conversion</option>
                  <option>3D Puff Digitizing</option>
                  <option>Custom Patches</option>
                </select>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold font-display uppercase tracking-wider text-slate-500 mb-2">Width (inches)</label>
                <input type="number" className="w-full bg-slate-50 border-2 border-slate-200 rounded-xl text-slate-900 px-4 py-3.5 focus:outline-none focus:border-orange-500 focus:bg-white transition-all font-medium" placeholder="3.5" />
              </div>
              <div>
                <label className="block text-xs font-bold font-display uppercase tracking-wider text-slate-500 mb-2">Fabric Type</label>
                <select className="w-full bg-slate-50 border-2 border-slate-200 rounded-xl text-slate-900 px-4 py-3.5 focus:outline-none focus:border-orange-500 focus:bg-white transition-all font-medium appearance-none cursor-pointer">
                  <option>Cotton / Pique</option>
                  <option>Denim</option>
                  <option>Fleece</option>
                  <option>Polyester</option>
                  <option>Leather</option>
                  <option>Other</option>
                </select>
              </div>
            </div>
            
            <div>
              <label className="block text-xs font-bold font-display uppercase tracking-wider text-slate-500 mb-2">Special Instructions</label>
              <textarea rows="3" className="w-full bg-slate-50 border-2 border-slate-200 rounded-xl text-slate-900 px-4 py-3.5 focus:outline-none focus:border-orange-500 focus:bg-white transition-all resize-none font-medium" placeholder="Color changes, thread sequence, or specific formatting..."></textarea>
            </div>
          </div>

          <hr className="border-slate-100 border-2" />

          <div className="space-y-6">
            <h3 className="text-2xl font-display font-bold text-[#1e3a5f] flex items-center gap-3">
              <span className="w-10 h-10 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center text-sm border border-orange-200">2</span>
              Upload Artwork
            </h3>
            
            <div className="border-2 border-dashed border-slate-300 rounded-2xl p-12 text-center hover:border-orange-400 bg-slate-50 hover:bg-orange-50/50 transition-all cursor-pointer group mt-4">
              <div className="w-20 h-20 mx-auto rounded-full bg-white shadow-sm flex items-center justify-center mb-6 group-hover:scale-110 group-hover:shadow-md transition-all">
                <UploadCloud className="w-10 h-10 text-orange-500" />
              </div>
              <p className="text-[#1e3a5f] font-bold text-lg mb-2">Drag and drop your artwork here</p>
              <p className="text-slate-500 font-medium mb-6">Supported formats: JPG, PNG, PDF, AI, PSD (Max 20MB)</p>
              <button type="button" className="px-8 py-3 rounded-xl bg-white border border-slate-200 text-[#1e3a5f] font-bold hover:bg-slate-50 transition-colors shadow-sm">
                Browse Files
              </button>
            </div>
          </div>
          
          <div className="pt-4">
            <button type="button" className="w-full py-5 rounded-xl bg-orange-500 text-white font-bold text-lg hover:bg-orange-600 transition-all flex items-center justify-center gap-2 shadow-[0_15px_30px_rgba(249,115,22,0.25)] hover:shadow-[0_15px_35px_rgba(249,115,22,0.35)] hover:-translate-y-1">
              <Zap className="w-6 h-6" />
              Submit Order & Get Quote
            </button>
          </div>
          
        </form>
      </div>
    </div>
  );
}
