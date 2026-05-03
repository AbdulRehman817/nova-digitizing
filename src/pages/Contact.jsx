import { Mail, Phone, MapPin, Send } from 'lucide-react';

export default function Contact() {
  return (
    <div className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h1 className="text-4xl md:text-5xl font-display font-bold mb-6 text-[#1e3a5f]">Let's <span className="text-orange-500">Connect</span></h1>
        <p className="text-slate-600 font-medium text-lg">Have a question or need a custom quote? Our team is available 24/7 to assist you.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="bg-white p-8 md:p-12 rounded-3xl border border-slate-200 shadow-xl relative z-10">
          <h3 className="text-2xl font-display font-bold text-[#1e3a5f] mb-8">Send us a message</h3>
          <form className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold font-display uppercase tracking-wider text-slate-500 mb-2">First Name</label>
                <input type="text" className="w-full bg-slate-50 border-2 border-slate-200 rounded-xl text-slate-900 px-4 py-3 focus:outline-none focus:border-orange-500 focus:bg-white transition-all font-medium" placeholder="John" />
              </div>
              <div>
                <label className="block text-xs font-bold font-display uppercase tracking-wider text-slate-500 mb-2">Last Name</label>
                <input type="text" className="w-full bg-slate-50 border-2 border-slate-200 rounded-xl text-slate-900 px-4 py-3 focus:outline-none focus:border-orange-500 focus:bg-white transition-all font-medium" placeholder="Doe" />
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold font-display uppercase tracking-wider text-slate-500 mb-2">Email</label>
              <input type="email" className="w-full bg-slate-50 border-2 border-slate-200 rounded-xl text-slate-900 px-4 py-3 focus:outline-none focus:border-orange-500 focus:bg-white transition-all font-medium" placeholder="john@example.com" />
            </div>
            <div>
              <label className="block text-xs font-bold font-display uppercase tracking-wider text-slate-500 mb-2">Message</label>
              <textarea rows="4" className="w-full bg-slate-50 border-2 border-slate-200 rounded-xl text-slate-900 px-4 py-3 focus:outline-none focus:border-orange-500 focus:bg-white transition-all resize-none font-medium" placeholder="How can we help you?"></textarea>
            </div>
            <button type="button" className="w-full py-4 rounded-xl bg-orange-500 text-white font-bold hover:bg-orange-600 transition-all flex items-center justify-center gap-2 shadow-[0_10px_20px_rgba(249,115,22,0.2)]">
              <Send className="w-5 h-5" />
              Send Message
            </button>
          </form>
        </div>

        <div className="flex flex-col justify-center space-y-12 pl-0 lg:pl-12">
          <div className="flex items-start gap-6">
            <div className="w-16 h-16 rounded-2xl bg-orange-50 border border-orange-100 flex items-center justify-center shrink-0 shadow-sm">
              <Mail className="w-7 h-7 text-orange-500" />
            </div>
            <div>
              <h4 className="font-display font-bold text-xl text-[#1e3a5f] mb-2">Email Support</h4>
              <p className="text-slate-500 font-medium mb-2">Get a response within 1 hour.</p>
              <a href="mailto:info@novadigitizing.com" className="text-orange-500 hover:text-orange-600 transition-colors font-bold">info@novadigitizing.com</a>
            </div>
          </div>
          
          <div className="flex items-start gap-6">
            <div className="w-16 h-16 rounded-2xl bg-orange-50 border border-orange-100 flex items-center justify-center shrink-0 shadow-sm">
              <Phone className="w-7 h-7 text-orange-500" />
            </div>
            <div>
              <h4 className="font-display font-bold text-xl text-[#1e3a5f] mb-2">Phone</h4>
              <p className="text-slate-500 font-medium mb-2">Available Mon-Fri, 9am - 5pm EST.</p>
              <a href="tel:+15551234567" className="text-orange-500 hover:text-orange-600 transition-colors font-bold">+1 (555) 123-4567</a>
            </div>
          </div>

          <div className="flex items-start gap-6">
            <div className="w-16 h-16 rounded-2xl bg-[#4da8da]/10 border border-[#4da8da]/20 flex items-center justify-center shrink-0 shadow-sm">
              <MapPin className="w-7 h-7 text-[#4da8da]" />
            </div>
            <div>
              <h4 className="font-display font-bold text-xl text-[#1e3a5f] mb-2">Office</h4>
              <p className="text-slate-500 font-medium leading-relaxed">123 Digital Way, Suite 400<br/>New York, NY 10012</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
