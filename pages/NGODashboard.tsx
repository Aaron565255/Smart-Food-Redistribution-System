import React, { useState } from 'react';
import { Search, Map, Filter, ListFilter } from 'lucide-react';
import { MOCK_FOOD_ITEMS } from '../mockData.ts';
import SmartFoodCard from '../components/SmartFoodCard.tsx';
import { FoodItem } from '../types.ts';

const NGODashboard = () => {
  const [items, setItems] = useState<FoodItem[]>(MOCK_FOOD_ITEMS);
  const [filter, setFilter] = useState('all');

  const handleClaim = (id: string) => {
    // Optimistic UI update
    const updatedItems = items.map(item => 
      item.id === id ? { ...item, status: 'reserved' as const } : item
    );
    setItems(updatedItems);
    alert("Donation successfully claimed! A volunteer will be assigned shortly.");
  };

  const filteredItems = items.filter(item => {
    if (filter === 'all') return true;
    if (filter === 'available') return item.status === 'available';
    return true;
  });

  return (
    <div className="space-y-8">
      <div className="bg-white rounded-3xl border border-slate-100 p-8 shadow-sm">
         <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
           <div>
             <h1 className="text-3xl font-bold text-slate-900 mb-2">Find Donations</h1>
             <p className="text-slate-500 font-medium">Browse smart matches based on your organization's needs.</p>
           </div>
           
           <div className="flex flex-wrap gap-3 w-full lg:w-auto">
              <div className="relative flex-grow lg:flex-grow-0 lg:w-80">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input 
                  type="text" 
                  placeholder="Search by food type, donor..." 
                  className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-200 text-sm font-medium focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all"
                />
              </div>
              <button className="p-3 border border-slate-200 rounded-xl hover:bg-slate-50 text-slate-600 transition-colors">
                <Filter className="w-5 h-5" />
              </button>
              <button className="p-3 border border-slate-200 rounded-xl hover:bg-slate-50 text-slate-600 transition-colors">
                <Map className="w-5 h-5" />
              </button>
           </div>
         </div>

         {/* Filter Tabs */}
         <div className="flex gap-4 mt-8 border-b border-slate-100 pb-1">
            {['all', 'available', 'urgent'].map(f => (
               <button 
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`pb-3 px-2 text-sm font-bold capitalize transition-all border-b-2 ${
                     filter === f 
                     ? 'text-emerald-600 border-emerald-500' 
                     : 'text-slate-400 border-transparent hover:text-slate-600'
                  }`}
               >
                  {f} Items
               </button>
            ))}
         </div>
      </div>

      {/* Map Placeholder */}
      <div className="w-full h-64 bg-slate-100 rounded-3xl border border-slate-200 flex items-center justify-center relative overflow-hidden group cursor-pointer shadow-inner">
         <div className="absolute inset-0 bg-[url('https://maps.googleapis.com/maps/api/staticmap?center=40.714728,-73.998672&zoom=13&size=1200x400&sensor=false&style=feature:all|element:labels|visibility:off')] bg-cover opacity-60 group-hover:opacity-80 transition-all duration-500"></div>
         <div className="absolute inset-0 bg-gradient-to-b from-transparent to-slate-900/10"></div>
         <div className="relative z-10 bg-white/90 backdrop-blur-md px-6 py-3 rounded-full text-sm font-bold text-slate-800 shadow-lg flex items-center transform group-hover:scale-105 transition-transform">
            <Map className="w-4 h-4 mr-2 text-emerald-600" />
            View {filteredItems.length} donations on live map
         </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredItems.map(item => (
          <SmartFoodCard 
            key={item.id} 
            item={item} 
            userRole="ngo" 
            onAction={handleClaim}
          />
        ))}
      </div>

      {filteredItems.length === 0 && (
        <div className="text-center py-20 bg-white rounded-3xl border border-slate-100 border-dashed">
          <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
             <ListFilter className="w-8 h-8 text-slate-300" />
          </div>
          <h3 className="text-lg font-bold text-slate-800 mb-1">No matches found</h3>
          <p className="text-slate-500">Try adjusting your filters or search terms.</p>
        </div>
      )}
    </div>
  );
};

export default NGODashboard;