import { CheckCircle } from 'lucide-react';

const servicesList = [
  {
    title: 'Logo Digitizing',
    description: 'Perfect for corporate apparel, uniforms, and promotional items. We ensure your logo is crisp, legible, and optimized for any fabric.',
    image: 'https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    bullets: ['Left chest optimization', 'Small text clarity', 'Underlay structuring']
  },
  {
    title: '3D Puff Embroidery',
    description: 'Make your designs pop with raised, three-dimensional stitching. Ideal for caps, hats, and premium streetwear.',
    image: 'https://images.unsplash.com/photo-1582214406206-3825832a893d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    bullets: ['Foam density matching', 'Capping techniques', 'Clean edges']
  },
  {
    title: 'Vector Art Conversion',
    description: 'Transform raster images (JPG, PNG) into infinitely scalable vector graphics. Essential for screen printing and large-scale banners.',
    image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    bullets: ['100% manual tracing', 'No auto-trace artifacts', 'Color separation']
  }
];

export default function Services() {
  return (
    <div className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center max-w-3xl mx-auto mb-20">
        <h1 className="text-4xl md:text-5xl font-display font-bold mb-6 text-[#1e3a5f]">Expert <span className="text-orange-500">Digitizing Services</span></h1>
        <p className="text-slate-600 font-medium text-lg">We provide comprehensive, high-precision digitizing and vector solutions for the apparel and promotional industry.</p>
      </div>

      <div className="space-y-24">
        {servicesList.map((service, idx) => (
          <div key={idx} className={`flex flex-col ${idx % 2 !== 0 ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-12`}>
            <div className="flex-1 w-full relative">
              <div className="absolute inset-0 bg-[#4da8da]/20 blur-[80px] rounded-full pointer-events-none"></div>
              <img src={service.image} alt={service.title} className="w-full aspect-[4/3] object-cover rounded-3xl relative z-10 border border-slate-200 shadow-xl" />
            </div>
            
            <div className="flex-1 w-full space-y-6">
              <h2 className="text-3xl font-display font-bold text-[#1e3a5f]">{service.title}</h2>
              <p className="text-slate-600 font-medium text-lg leading-relaxed">{service.description}</p>
              
              <ul className="space-y-4 pt-4">
                {service.bullets.map((bullet, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <CheckCircle className="w-6 h-6 text-orange-500" />
                    <span className="text-slate-700 font-bold">{bullet}</span>
                  </li>
                ))}
              </ul>
              
              <div className="pt-8">
                <a href="/order" className="px-8 py-4 rounded-xl bg-orange-500 text-white font-bold hover:bg-orange-600 transition-all shadow-[0_10px_20px_rgba(249,115,22,0.2)] hover:shadow-[0_10px_25px_rgba(249,115,22,0.3)] inline-block">
                  Order This Service
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
