import Evolution from "../components/Evolution";
import { MessageCircle, MapPin, Sparkles, Phone } from 'lucide-react';

export default function Home() {
  return (
    <main className="bg-[#fcfcfc] min-h-screen">
      {/* Hero Section */}
      <section className="h-screen flex flex-col justify-center items-center px-6 text-center">
        <h1 className="text-6xl md:text-8xl font-extralight tracking-tighter text-slate-900 mb-6 italic font-serif">
          The Art of <br/> <span className="not-italic">Skin Recovery.</span>
        </h1>
        <p className="text-slate-400 text-[10px] tracking-[0.5em] uppercase mb-12">Pondicherry • White Town Aesthetics</p>
        <a href="#contact" className="px-10 py-4 bg-slate-900 text-white rounded-full text-[10px] tracking-widest hover:bg-rose-600 transition-all duration-500">
          START YOUR JOURNEY
        </a>
      </section>

      {/* Interactive evolution */}
      <section className="py-32 px-6 bg-slate-50">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-20 items-center">
          <Evolution />
          <div className="space-y-8">
            <div className="flex items-center gap-4 text-rose-400">
              <Sparkles size={16} />
              <span className="text-[10px] tracking-[0.3em] uppercase">Interactive Results</span>
            </div>
            <h2 className="text-4xl font-light leading-tight">Science Meets <br/> Luxury Care.</h2>
            <p className="text-slate-500 leading-relaxed font-light">
              Specializing in medical-grade correction for melasma, redness, and chronic dullness. 
              Our treatments are curated for the tropical climate of Pondicherry.
            </p>
            <div className="pt-6 grid grid-cols-2 gap-8">
               <div className="border-l border-slate-200 pl-4">
                 <p className="text-xl font-light italic">98%</p>
                 <p className="text-[9px] text-slate-400 uppercase tracking-widest">Satisfaction</p>
               </div>
               <div className="border-l border-slate-200 pl-4">
                 <p className="text-xl font-light italic">15+</p>
                 <p className="text-[9px] text-slate-400 uppercase tracking-widest">Specialized Services</p>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Registration & Follow-up Form */}
      <section id="contact" className="py-32 flex justify-center px-6">
        <div className="w-full max-w-md bg-white p-12 rounded-[3rem] shadow-sm border border-slate-100 text-center">
          <h3 className="text-2xl font-light mb-2">Join the Inner Circle</h3>
          <p className="text-slate-400 text-[10px] mb-10 tracking-[0.2em] uppercase font-bold">Priority Enquiry & Follow-up</p>
          <form className="space-y-4">
            <input 
type="tel" 
    placeholder="WhatsApp Number" 
    // Add this line below to fix the error
    suppressHydrationWarning 
    className="w-full p-5 bg-slate-50 rounded-2xl outline-none focus:ring-1 focus:ring-rose-200 transition text-sm text-center" 
  />
  <button 
    type="submit"
    // Add this line below as well
    suppressHydrationWarning 
    className="w-full bg-slate-900 text-white py-5 rounded-2xl text-[10px] tracking-[0.3em] font-bold hover:bg-rose-600 transition-all active:scale-95"
  >
              REGISTER FOR OFFERS
            </button>
          </form>
          <div className="mt-12 pt-8 border-t border-slate-50 flex justify-center gap-8 text-slate-300">
            <MessageCircle size={20} className="cursor-pointer hover:text-rose-500 transition" />
            <MapPin size={20} className="cursor-pointer hover:text-rose-500 transition" />
            <Phone size={20} className="cursor-pointer hover:text-rose-500 transition" />
          </div>
        </div>
      </section>
    </main>
  );
}