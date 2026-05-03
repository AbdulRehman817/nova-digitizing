import { Link } from 'react-router-dom';
import { Sparkles, HardHat, Shirt, Layers, Pencil, Dumbbell } from 'lucide-react';

export default function CoreServices() {
  const services = [
    { icon: <Sparkles className="w-8 h-8 text-secondary" />, title: "Embroidery Digitizing" },
    { icon: <HardHat className="w-8 h-8 text-secondary" />, title: "Cap Digitizing" },
    { icon: <Shirt className="w-8 h-8 text-secondary" />, title: "Jacket Back Digitizing" },
    { icon: <Layers className="w-8 h-8 text-secondary" />, title: "3D Puff Digitizing" },
    { icon: <Pencil className="w-8 h-8 text-secondary" />, title: "Vector Art Conversion" },
    { icon: <Dumbbell className="w-8 h-8 text-secondary" />, title: "Custom Embroidery Patches" },
  ];

  return (
    <section className="flex flex-col items-center py-20 bg-gray-background">
      <h1 className="main-heading text-center">Our Core Services</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-5 my-10 px-6 lg:px-10 w-full max-w-6xl">
        {services.map((service, index) => (
          <div key={index} className="flex flex-col items-center text-center px-10 lg:px-20 py-8 bg-white rounded-2xl hover:shadow-xl transition">
            <span className="bg-secondary/20 flex items-center justify-center p-3 rounded-2xl mb-4">
              {service.icon}
            </span>
            <h3 className="text-lg font-heading font-semibold text-primary cursor-pointer">
              {service.title}
            </h3>
          </div>
        ))}
      </div>
      <Link to="/services">
        <button className="bg-cta text-white w-fit px-6 py-3 font-body rounded-xl transition-all duration-150 cursor-pointer shadow-sm hover:scale-105 hover:bg-cta/90 border-cta border-2 mt-5">
          View All Services
        </button>
      </Link>
    </section>
  );
}
