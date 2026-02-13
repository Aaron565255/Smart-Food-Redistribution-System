import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, PieChart, Pie, Cell } from 'recharts';

const Analytics = () => {
  const data = [
    { name: 'Mon', saved: 400, waste: 240 },
    { name: 'Tue', saved: 300, waste: 139 },
    { name: 'Wed', saved: 500, waste: 200 },
    { name: 'Thu', saved: 278, waste: 390 },
    { name: 'Fri', saved: 689, waste: 480 },
    { name: 'Sat', saved: 239, waste: 380 },
    { name: 'Sun', saved: 349, waste: 430 },
  ];

  const pieData = [
    { name: 'Vegetables', value: 400 },
    { name: 'Bakery', value: 300 },
    { name: 'Cooked Meals', value: 300 },
    { name: 'Packaged', value: 200 },
  ];

  const COLORS = ['#10b981', '#f59e0b', '#3b82f6', '#6366f1'];

  return (
    <div className="space-y-10">
      <div className="flex flex-col md:flex-row justify-between md:items-end gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Impact Analytics</h1>
          <p className="text-slate-500 font-medium">Visualizing our collective fight against food waste.</p>
        </div>
        <div className="bg-white px-4 py-2 rounded-xl border border-slate-200 text-sm font-semibold text-slate-600 shadow-sm">
           Last 7 Days
        </div>
      </div>

      {/* Hero Stat */}
      <div className="bg-gradient-to-r from-emerald-600 to-teal-700 rounded-3xl p-10 text-white text-center shadow-xl relative overflow-hidden">
         <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
         <div className="relative z-10">
            <h2 className="text-6xl font-black mb-4 tracking-tight">12.5 Tons</h2>
            <p className="text-emerald-100 text-xl font-medium mb-8">Total food rescued this year across the platform.</p>
            <div className="w-full max-w-lg mx-auto bg-black/20 rounded-full h-4 p-1 backdrop-blur-sm">
               <div className="bg-emerald-300 h-full rounded-full shadow-[0_0_10px_rgba(110,231,183,0.5)]" style={{width: '75%'}}></div>
            </div>
            <p className="text-sm text-emerald-200 mt-3 font-semibold uppercase tracking-widest">75% of yearly goal achieved</p>
         </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Main Chart */}
        <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-soft h-[400px] flex flex-col">
          <h3 className="font-bold text-slate-800 text-lg mb-6">Meals Saved vs Waste Reduced</h3>
          <div className="flex-grow">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorSaved" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis 
                   dataKey="name" 
                   axisLine={false} 
                   tickLine={false} 
                   tick={{fill: '#94a3b8', fontSize: 12}} 
                   dy={10}
                />
                <YAxis 
                   axisLine={false} 
                   tickLine={false} 
                   tick={{fill: '#94a3b8', fontSize: 12}} 
                />
                <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="#f1f5f9" />
                <Tooltip 
                  contentStyle={{ 
                     borderRadius: '12px', 
                     border: 'none', 
                     boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)', 
                     padding: '12px',
                     fontFamily: 'Inter, sans-serif' 
                  }} 
                />
                <Area 
                   type="monotone" 
                   dataKey="saved" 
                   stroke="#10b981" 
                   strokeWidth={3}
                   fillOpacity={1} 
                   fill="url(#colorSaved)" 
                   activeDot={{r: 6, fill: '#10b981', stroke: '#fff', strokeWidth: 2}}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Pie Chart */}
        <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-soft h-[400px] flex flex-col">
          <h3 className="font-bold text-slate-800 text-lg mb-6">Food Categories Rescued</h3>
          <div className="flex-grow relative">
             <ResponsiveContainer width="100%" height="100%">
               <PieChart>
                 <Pie
                   data={pieData}
                   innerRadius={80}
                   outerRadius={100}
                   paddingAngle={5}
                   dataKey="value"
                   cornerRadius={6}
                 >
                   {pieData.map((entry, index) => (
                     <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} strokeWidth={0} />
                   ))}
                 </Pie>
                 <Tooltip 
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }} 
                 />
               </PieChart>
             </ResponsiveContainer>
             
             {/* Centered Total */}
             <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="text-center">
                   <div className="text-3xl font-black text-slate-800">1.2k</div>
                   <div className="text-xs text-slate-400 font-bold uppercase">Items</div>
                </div>
             </div>
          </div>
          
          <div className="flex justify-center flex-wrap gap-4 mt-4">
             {pieData.map((entry, index) => (
               <div key={index} className="flex items-center text-xs font-semibold text-slate-600 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-100">
                  <div className="w-2 h-2 rounded-full mr-2" style={{backgroundColor: COLORS[index]}}></div>
                  {entry.name}
               </div>
             ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;