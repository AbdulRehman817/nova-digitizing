import { Upload, Cpu, ShieldCheck, Send } from 'lucide-react';

export default function Process() {
  const steps = [
    {
      num: 1,
      icon: <Upload className="w-8 h-8 text-secondary" />,
      title: "Submit Your Design",
      desc: "Upload your artwork in any format"
    },
    {
      num: 2,
      icon: <Cpu className="w-8 h-8 text-secondary" />,
      title: "Expert Digitizing Process",
      desc: "Our specialists create precise stitch files"
    },
    {
      num: 3,
      icon: <ShieldCheck className="w-8 h-8 text-secondary" />,
      title: "Quality Testing & Sew-Out",
      desc: "Every file is tested for perfection"
    },
    {
      num: 4,
      icon: <Send className="w-8 h-8 text-secondary" />,
      title: "File Delivery Within Hours",
      desc: "Receive production-ready files fast"
    }
  ];

  return (
    <section className="flex flex-col items-center bg-gray-background py-20 px-6">
      <h1 className="main-heading text-center">Simple 4-Step Process</h1>
      <div className="flex flex-wrap flex-col lg:flex-row gap-10 my-10 justify-center">
        {steps.map((step) => (
          <div key={step.num} className="flex-col flex items-center text-center">
            <span className="bg-secondary/20 flex items-center justify-center p-4 rounded-full mb-4 w-fit relative">
              {step.icon}
              <span className="absolute -top-2 -right-2 bg-cta text-white text-sm font-bold w-6 h-6 flex items-center justify-center rounded-full">
                {step.num}
              </span>
            </span>
            <h3 className="text-lg font-heading font-semibold text-primary">
              {step.title}
            </h3>
            <p className="text-primary/80 text-sm font-body mt-2">
              {step.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
