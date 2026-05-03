import { Star, Quote } from 'lucide-react';

export default function Testimonials() {
  const testimonials = [
    {
      text: "The stitch quality was outstanding and delivery was incredibly fast. Our embroidery production has never been smoother!",
      author: "Sarah Mitchell",
      role: "Owner, Premier Stitchworks"
    },
    {
      text: "Best digitizing company we have worked with. Accurate, reliable, and they truly understand embroidery.",
      author: "James Cooper",
      role: "Production Manager, ThreadCraft Co."
    }
  ];

  return (
    <section className="py-20 bg-white-background flex flex-col items-center px-6">
      <h1 className="text-center text-3xl md:text-4xl mb-10 text-primary font-heading font-bold max-w-2xl">
        Trusted by Embroidery Businesses Worldwide
      </h1>
      
      <div className="flex flex-col md:flex-row max-w-[90%] lg:max-w-[80%] gap-6 justify-center items-stretch">
        {testimonials.map((t, i) => (
          <div key={i} className="flex flex-col flex-1 h-auto mb-10 md:mb-0">
            <div className="flex flex-col h-full justify-between shadow-sm bg-white p-6 md:p-8 rounded-xl relative hover:shadow-md transition">
              <div className="flex flex-col gap-y-4 relative z-10">
                <div className="flex gap-x-1">
                  {[...Array(5)].map((_, idx) => (
                    <Star key={idx} className="w-5 h-5 fill-cta text-cta" />
                  ))}
                </div>
                <p className="text-primary/70 italic text-lg leading-relaxed">
                  "{t.text}"
                </p>
              </div>
              <div className="mt-8 relative z-10">
                <p className="text-primary font-semibold text-lg">{t.author}</p>
                <p className="text-black/70 text-sm mt-1">{t.role}</p>
              </div>
              <Quote className="absolute top-5 right-5 w-16 h-16 md:w-24 md:h-24 text-secondary/10 rotate-180" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
