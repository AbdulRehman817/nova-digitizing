import { Clock, Target, RefreshCcw, DollarSign, FileTypeCorner, Headphones } from 'lucide-react';

export default function Features() {
  const features = [
    {
      icon: <Clock className="w-8 h-8 text-secondary" />,
      title: "Fast Turnaround",
      desc: "2–6 hour delivery on most orders"
    },
    {
      icon: <Target className="w-8 h-8 text-secondary" />,
      title: "Precision Stitching",
      desc: "Clean and optimized embroidery files"
    },
    {
      icon: <RefreshCcw className="w-8 h-8 text-secondary" />,
      title: "Unlimited Revisions",
      desc: "No extra cost until you're satisfied"
    },
    {
      icon: <DollarSign className="w-8 h-8 text-secondary" />,
      title: "Affordable Pricing",
      desc: "Competitive rates for all budgets"
    },
    {
      icon: <FileTypeCorner className="w-8 h-8 text-secondary" />,
      title: "Multi-Format Delivery",
      desc: "DST, PES, EMB and more"
    },
    {
      icon: <Headphones className="w-8 h-8 text-secondary" />,
      title: "24/7 Support",
      desc: "We're always here to help"
    }
  ];

  return (
    <section className="bg-gray-background flex flex-col items-center py-20 px-6 lg:px-10">
      <h1 className="main-heading ">Why Businesses Trust Our Digitizing Experts</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10 mt-10 w-full max-w-6xl">
        {features.map((feature, index) => (
          <div key={index} className="flex flex-col items-start text-left p-8 bg-white rounded-2xl shadow-md hover:shadow-xl transition">
            <span className="bg-secondary/20 flex items-center justify-center p-3 rounded-2xl mb-4">
              {feature.icon}
            </span>
            <h2 className="text-xl font-heading font-semibold text-primary">{feature.title}</h2>
            <p className="text-secondary font-body mt-2 text-sm">{feature.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
