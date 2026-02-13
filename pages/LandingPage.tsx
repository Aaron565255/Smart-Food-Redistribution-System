import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Leaf, Users, Heart, ArrowRight, TrendingUp, ShieldCheck, Zap } from 'lucide-react';
import { IMPACT_STATS } from '../mockData.ts';

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col space-y-32 pb-20">
      
      {/* Hero Section */}
      <section className="relative mt-4">
        <div className="bg-slate-900 rounded-[2.5rem] overflow-hidden min-h-[600px] flex items-center relative shadow-2xl shadow-slate-200">
          {/* Background Image & Overlay */}
          <div className="absolute inset-0 z-0">
            <img 
              src="https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&q=80" 
              alt="Community Food Sharing"
              className="w-full h-full object-cover opacity-40 mix-blend-overlay" 
            />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/90 to-transparent"></div>
          </div>

          <div className="relative z-10 w-full max-w-7xl mx-auto px-8 md:px-16 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in">
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 backdrop-blur-sm text-emerald-400 text-sm font-bold mb-8">
                <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-400 mr-3 animate-pulse shadow-[0_0_10px_#10b981]"></span>
                Live Beta: Smart Redistribution
              </div>
              <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 text-white leading-[1.1]">
                Bridge the Gap. <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300">
                  End Food Waste.
                </span>
              </h1>
              <p className="text-xl text-slate-300 mb-10 leading-relaxed max-w-xl font-light">
                Our AI-driven platform instantly connects surplus food from businesses to communities in need. Join the zero-waste revolution today.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-5">
                <button 
                  onClick={() => navigate('/auth')}
                  className="group px-8 py-4 bg-emerald-500 hover:bg-emerald-400 text-slate-900 font-bold rounded-full transition-all shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:shadow-[0_0_30px_rgba(16,185,129,0.5)] flex items-center justify-center text-lg"
                >
                  Start Donating 
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <button 
                  onClick={() => document.getElementById('impact')?.scrollIntoView({behavior: 'smooth'})}
                  className="px-8 py-4 bg-white/5 hover:bg-white/10 backdrop-blur-md text-white font-bold rounded-full transition-all border border-white/10 hover:border-white/20 text-lg"
                >
                  See Our Impact
                </button>
              </div>
            </div>

            {/* Abstract Visual / Stats Card */}
            <div className="hidden lg:block relative animate-fade-in delay-200">
               <div className="absolute -inset-4 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-[2rem] blur-2xl opacity-20 animate-pulse"></div>
               <div className="relative bg-slate-800/50 backdrop-blur-xl border border-white/10 p-8 rounded-[2rem] shadow-2xl">
                  <div className="flex items-center justify-between mb-8">
                     <h3 className="text-white font-bold text-lg">Live Activity</h3>
                     <div className="flex space-x-1">
                        <span className="w-2 h-2 bg-red-500 rounded-full animate-bounce"></span>
                        <span className="w-2 h-2 bg-yellow-500 rounded-full animate-bounce delay-100"></span>
                        <span className="w-2 h-2 bg-green-500 rounded-full animate-bounce delay-200"></span>
                     </div>
                  </div>
                  <div className="space-y-4">
                     {[1, 2, 3].map((_, i) => (
                        <div key={i} className="flex items-center p-4 bg-white/5 rounded-xl border border-white/5 hover:bg-white/10 transition-colors">
                           <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400 mr-4">
                              <Leaf className="w-5 h-5" />
                           </div>
                           <div>
                              <div className="text-white font-medium text-sm">New Donation Posted</div>
                              <div className="text-slate-400 text-xs">2 mins ago • 5kg Vegetables</div>
                           </div>
                        </div>
                     ))}
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Value Proposition */}
      <section className="px-4">
        <div className="text-center mb-20">
          <h2 className="text-4xl font-extrabold text-slate-900 mb-6">Built for Efficiency</h2>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto leading-relaxed">
            We use advanced logistics and real-time matching to ensure food reaches those who need it while it's still fresh.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {[
            { 
              icon: <Zap className="w-8 h-8 text-amber-500" />, 
              title: "Instant Matching", 
              desc: "Our algorithm matches donations to the nearest NGO based on capacity and need within seconds.",
              color: "bg-amber-500/10"
            },
            { 
              icon: <ShieldCheck className="w-8 h-8 text-emerald-500" />, 
              title: "Safety First", 
              desc: "AI-powered safety checks and verified donor profiles ensure high-quality food standards.",
              color: "bg-emerald-500/10"
            },
            { 
              icon: <TrendingUp className="w-8 h-8 text-blue-500" />, 
              title: "Real-time Tracking", 
              desc: "Track every kilogram of food from pickup to delivery with live GPS and status updates.",
              color: "bg-blue-500/10"
            },
          ].map((feature, i) => (
            <div key={i} className="group bg-white p-10 rounded-[2rem] border border-slate-100 shadow-soft hover:shadow-xl transition-all hover:-translate-y-1">
              <div className={`w-16 h-16 rounded-2xl ${feature.color} flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-300`}>
                {feature.icon}
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">{feature.title}</h3>
              <p className="text-slate-600 leading-relaxed font-medium">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Impact Stats */}
      <section id="impact" className="relative">
        <div className="absolute inset-0 bg-slate-900 skew-y-3 transform origin-top-left -z-10 h-[120%]"></div>
        <div className="max-w-7xl mx-auto px-8 py-20 text-white">
           <div className="flex flex-col md:flex-row justify-between items-end mb-16 border-b border-white/10 pb-8">
             <div>
               <div className="text-emerald-400 font-bold tracking-widest uppercase text-sm mb-2">Live Dashboard</div>
               <h2 className="text-4xl md:text-5xl font-extrabold">Our Collective Impact</h2>
             </div>
             <div className="mt-6 md:mt-0 flex items-center bg-white/10 backdrop-blur-md px-5 py-2.5 rounded-full border border-white/10">
               <span className="relative flex h-3 w-3 mr-3">
                 <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                 <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
               </span>
               <span className="text-sm font-medium">Updating in real-time</span>
             </div>
           </div>

           <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
             {IMPACT_STATS.map((stat, i) => (
               <div key={i} className="group">
                 <div className="text-5xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-br from-white to-slate-400 mb-3 group-hover:from-emerald-400 group-hover:to-teal-300 transition-all duration-500">
                   {stat.value}
                 </div>
                 <div className="text-slate-400 font-bold uppercase tracking-wider text-sm mb-2">{stat.label}</div>
                 {stat.change && (
                   <div className="inline-flex items-center text-emerald-400 text-sm font-bold bg-emerald-400/10 px-2 py-1 rounded">
                     <TrendingUp className="w-3 h-3 mr-1" />
                     +{stat.change}% this week
                   </div>
                 )}
               </div>
             ))}
           </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 pb-12">
        <div className="bg-gradient-to-br from-emerald-600 to-teal-700 rounded-[2.5rem] p-12 md:p-24 text-center text-white relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-black/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>
          
          <div className="relative z-10 max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-6xl font-extrabold mb-8 tracking-tight">Ready to join the movement?</h2>
            <p className="text-emerald-100 text-xl mb-12 font-medium">Whether you're a donor, NGO, or volunteer, your contribution matters.</p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <button onClick={() => navigate('/auth')} className="px-10 py-5 bg-white text-emerald-700 font-bold rounded-2xl shadow-xl hover:scale-105 transition-transform text-lg">
                Get Started Now
              </button>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default LandingPage;