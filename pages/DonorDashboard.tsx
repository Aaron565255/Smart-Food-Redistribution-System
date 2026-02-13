import React, { useState } from 'react';
import { Plus, X, Upload, TrendingUp, Package, Users } from 'lucide-react';
import { FoodItem } from '../types.ts';
import { MOCK_FOOD_ITEMS } from '../mockData.ts';
import SmartFoodCard from '../components/SmartFoodCard.tsx';

const DonorDashboard = () => {
  const [showModal, setShowModal] = useState(false);
  const [listings, setListings] = useState<FoodItem[]>(MOCK_FOOD_ITEMS);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    quantity: '',
    type: 'cooked',
    expiry: ''
  });

  const handlePostFood = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate AI Processing
    setTimeout(() => {
      const newItem: FoodItem = {
        id: Math.random().toString(36).substr(2, 9),
        title: formData.title,
        quantity: formData.quantity,
        type: formData.type as any,
        expiryTime: new Date(formData.expiry).toISOString(),
        donorName: 'Eco Bakery (You)',
        location: 'Downtown Market',
        distance: 0,
        status: 'available',
        safetyScore: Math.floor(Math.random() * (100 - 80) + 80), // Simulate high score
        tags: ['Freshly Added', 'User Generated'],
        matchReason: 'AI is finding the best NGO match...',
        imageUrl: 'https://picsum.photos/seed/new/400/300'
      };

      setListings([newItem, ...listings]);
      setLoading(false);
      setShowModal(false);
      setFormData({ title: '', quantity: '', type: 'cooked', expiry: '' });
    }, 1500);
  };

  return (
    <div className="space-y-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Donor Dashboard</h1>
          <p className="text-slate-500 font-medium">Manage your donations and track your community impact.</p>
        </div>
        <button 
          onClick={() => setShowModal(true)}
          className="flex items-center px-6 py-3 bg-emerald-600 text-white font-bold rounded-xl hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-200 hover:shadow-emerald-300 hover:-translate-y-0.5"
        >
          <Plus className="w-5 h-5 mr-2" />
          Post Donation
        </button>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: 'Active Listings', value: listings.filter(l => l.status === 'available').length, icon: Package, color: 'text-blue-600', bg: 'bg-blue-50' },
          { label: 'Total Donated', value: '342 kg', icon: TrendingUp, color: 'text-emerald-600', bg: 'bg-emerald-50' },
          { label: 'People Fed', value: '890', icon: Users, color: 'text-amber-600', bg: 'bg-amber-50' }
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center hover:shadow-md transition-shadow">
            <div className={`w-14 h-14 rounded-xl ${stat.bg} flex items-center justify-center mr-5`}>
               <stat.icon className={`w-7 h-7 ${stat.color}`} />
            </div>
            <div>
               <div className="text-slate-500 text-sm font-bold uppercase tracking-wider mb-1">{stat.label}</div>
               <div className="text-3xl font-extrabold text-slate-800">{stat.value}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="space-y-6">
         <h2 className="text-xl font-bold text-slate-800 flex items-center">
            Recent Listings
            <span className="ml-3 px-3 py-1 bg-slate-100 text-slate-500 text-xs rounded-full">{listings.length} items</span>
         </h2>
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
           {listings.map(item => (
             <SmartFoodCard key={item.id} item={item} userRole="donor" />
           ))}
         </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl scale-100 transition-transform">
            <div className="flex justify-between items-center p-6 border-b border-slate-100 bg-slate-50/50">
              <h3 className="text-xl font-bold text-slate-800">Post New Donation</h3>
              <button onClick={() => setShowModal(false)} className="p-2 hover:bg-slate-100 rounded-full text-slate-400 hover:text-slate-600 transition-colors">
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <form onSubmit={handlePostFood} className="p-8 space-y-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Item Name</label>
                  <input 
                    required
                    value={formData.title}
                    onChange={e => setFormData({...formData, title: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all font-medium"
                    placeholder="e.g., 20 Sandwiches"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                     <label className="block text-sm font-bold text-slate-700 mb-2">Quantity</label>
                     <input 
                        required
                        value={formData.quantity}
                        onChange={e => setFormData({...formData, quantity: e.target.value})}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all font-medium"
                        placeholder="e.g., 5kg"
                     />
                  </div>
                  <div>
                     <label className="block text-sm font-bold text-slate-700 mb-2">Type</label>
                     <div className="relative">
                       <select 
                          value={formData.type}
                          onChange={e => setFormData({...formData, type: e.target.value})}
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all font-medium appearance-none bg-white"
                       >
                         <option value="cooked">Cooked Meal</option>
                         <option value="raw">Raw Ingredients</option>
                         <option value="packaged">Packaged Goods</option>
                       </select>
                       <div className="absolute inset-y-0 right-0 flex items-center px-4 pointer-events-none text-slate-500">
                          <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20"><path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" /></svg>
                       </div>
                     </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Expiry Time</label>
                  <input 
                    type="datetime-local"
                    required
                    value={formData.expiry}
                    onChange={e => setFormData({...formData, expiry: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all font-medium text-slate-600"
                  />
                </div>
              </div>

              {/* Fake AI Analysis Visual */}
              <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 flex items-start gap-3">
                 <div className="bg-blue-100 p-2 rounded-lg mt-0.5">
                    <Upload className="w-4 h-4 text-blue-600" />
                 </div>
                 <div className="text-sm text-slate-600 leading-relaxed">
                   <span className="font-bold text-blue-700 block mb-1">AI Safety Analysis</span> 
                   We will automatically analyze your inputs and location to generate a safety score and find the best match.
                 </div>
              </div>

              <div className="pt-2">
                <button 
                  type="submit" 
                  disabled={loading}
                  className="w-full py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl shadow-lg transition-all flex items-center justify-center disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin mr-3"></div>
                      Processing with AI...
                    </>
                  ) : (
                    'Post Food Donation'
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default DonorDashboard;