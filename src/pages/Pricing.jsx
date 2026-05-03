import { CheckCircle2 } from 'lucide-react';

const pricingPlans = [
  {
    name: 'Standard Digitizing',
    price: '$15',
    description: 'Perfect for left chest logos and simple designs.',
    features: ['Up to 5,000 stitches', '2-6 hour turnaround', 'Unlimited revisions', 'DST, PES, EMB formats', 'Free sew-out preview'],
    popular: true,
  },
  {
    name: 'Jacket Backs',
    price: '$35',
    description: 'Complex and large-scale embroidery designs.',
    features: ['Up to 50,000 stitches', '24 hour turnaround', 'Unlimited revisions', 'Complex blending & gradients', 'Dedicated QC process'],
    popular: false,
  },
  {
    name: 'Vector Art',
    price: '$12',
    description: 'Convert any raster image to a scalable vector.',
    features: ['100% manual tracing', '2-6 hour turnaround', 'AI, EPS, SVG, PDF formats', 'Color separation ready', 'Print-ready resolution'],
    popular: false,
  }
];

export default function Pricing() {
  return (
    <div className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h1 className="text-4xl md:text-5xl font-display font-bold mb-6 text-[#1e3a5f]">Simple, Transparent <span className="text-orange-500">Pricing</span></h1>
        <p className="text-slate-600 font-medium text-lg">No hidden fees or complex stitch-count calculators. Straightforward flat rates for most orders.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {pricingPlans.map((plan, i) => (
          <div key={i} className={`bg-white rounded-3xl p-8 relative flex flex-col transition-all ${plan.popular ? 'border-2 border-orange-500 shadow-[0_20px_40px_rgba(249,115,22,0.1)] scale-105 z-10' : 'border border-slate-200 shadow-md hover:shadow-lg'}`}>
            {plan.popular && (
              <div className="absolute top-0 right-8 -translate-y-1/2 bg-orange-500 text-white text-xs font-bold uppercase tracking-wider py-1.5 px-4 rounded-full shadow-md">
                Most Popular
              </div>
            )}
            <h3 className="text-2xl font-display font-bold text-[#1e3a5f] mb-2">{plan.name}</h3>
            <p className="text-slate-500 font-medium mb-6 min-h-[48px]">{plan.description}</p>
            <div className="mb-8 border-b border-slate-100 pb-8">
              <span className="text-5xl font-display font-extrabold text-[#1e3a5f]">
                {plan.price}
              </span>
              <span className="text-slate-400 font-semibold"> / flat rate</span>
            </div>
            
            <ul className="space-y-4 mb-8 flex-grow">
              {plan.features.map((feature, j) => (
                <li key={j} className="flex items-start gap-3">
                  <CheckCircle2 className={`w-6 h-6 shrink-0 ${plan.popular ? 'text-orange-500' : 'text-[#4da8da]'}`} />
                  <span className="text-slate-700 font-semibold">{feature}</span>
                </li>
              ))}
            </ul>
            
            <button className={`w-full py-4 rounded-xl font-bold transition-all ${plan.popular ? 'bg-orange-500 text-white hover:bg-orange-600 shadow-[0_10px_20px_rgba(249,115,22,0.2)]' : 'bg-slate-50 text-[#1e3a5f] hover:bg-slate-100 border border-slate-200'}`}>
              Get Started
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
