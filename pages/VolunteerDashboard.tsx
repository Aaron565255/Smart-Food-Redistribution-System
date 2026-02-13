import React, { useState } from 'react';
import { MOCK_FOOD_ITEMS } from '../mockData.ts';
import { FoodItem } from '../types.ts';
import SmartFoodCard from '../components/SmartFoodCard.tsx';
import { Navigation, CheckSquare, Award, Clock } from 'lucide-react';

const VolunteerDashboard = () => {
  const [tasks, setTasks] = useState<FoodItem[]>(
    MOCK_FOOD_ITEMS.filter(i => ['reserved', 'picked_up'].includes(i.status))
  );

  const handleTaskAction = (id: string) => {
    const updatedTasks = tasks.map(item => {
      if (item.id !== id) return item;
      
      if (item.status === 'reserved') {
        return { ...item, status: 'picked_up' as const };
      } else if (item.status === 'picked_up') {
        return { ...item, status: 'delivered' as const };
      }
      return item;
    });
    setTasks(updatedTasks);
  };

  const activeTasks = tasks.filter(t => t.status !== 'delivered');
  const completedTasks = tasks.filter(t => t.status === 'delivered');

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div className="bg-slate-900 rounded-3xl p-8 md:p-12 text-white shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-12 opacity-10">
           <Navigation className="w-64 h-64" />
        </div>
        <div className="relative z-10">
           <h1 className="text-3xl md:text-4xl font-extrabold mb-4">Mission Control</h1>
           <p className="text-slate-300 text-lg max-w-xl">
             You have <span className="text-emerald-400 font-bold">{activeTasks.length} active tasks</span> today. Keep up the great work reducing waste!
           </p>
           
           <div className="flex gap-6 mt-8">
             <div className="flex items-center gap-3 bg-white/10 px-4 py-2 rounded-lg backdrop-blur-sm">
                <Clock className="w-5 h-5 text-amber-400" />
                <span className="font-bold">18.5 hrs logged</span>
             </div>
             <div className="flex items-center gap-3 bg-white/10 px-4 py-2 rounded-lg backdrop-blur-sm">
                <Navigation className="w-5 h-5 text-blue-400" />
                <span className="font-bold">142 km covered</span>
             </div>
           </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* Main Feed */}
        <div className="flex-grow space-y-6">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-xl font-bold text-slate-800 flex items-center">
               <span className="bg-emerald-100 p-2 rounded-lg mr-3 text-emerald-600">
                  <Navigation className="w-5 h-5" />
               </span>
               Current Routes
            </h2>
          </div>
          
          {activeTasks.length > 0 ? (
            <div className="grid gap-8">
              {activeTasks.map(item => (
                <SmartFoodCard 
                  key={item.id} 
                  item={item} 
                  userRole="volunteer"
                  onAction={handleTaskAction} 
                />
              ))}
            </div>
          ) : (
            <div className="p-12 bg-white rounded-3xl border border-slate-100 text-center shadow-sm">
              <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
                 <CheckSquare className="w-8 h-8 text-emerald-500" />
              </div>
              <h3 className="text-lg font-bold text-slate-800 mb-1">All caught up!</h3>
              <p className="text-slate-500">No pending pickups at the moment.</p>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="w-full lg:w-96 flex-shrink-0 space-y-6">
          
          {/* Badge Widget */}
          <div className="bg-gradient-to-br from-emerald-50 to-teal-50 p-6 rounded-3xl border border-emerald-100">
             <div className="flex items-center gap-4 mb-4">
                <div className="bg-white p-3 rounded-full shadow-sm">
                   <Award className="w-8 h-8 text-emerald-600" />
                </div>
                <div>
                   <h4 className="font-bold text-emerald-900">Top Volunteer</h4>
                   <p className="text-xs text-emerald-700 font-medium">Top 5% this month</p>
                </div>
             </div>
             <div className="w-full bg-white/50 rounded-full h-2 overflow-hidden">
                <div className="bg-emerald-500 h-full w-[85%] rounded-full"></div>
             </div>
             <p className="text-xs text-center mt-2 text-emerald-600 font-semibold">150 points to next tier</p>
          </div>

          {/* History Widget */}
          {completedTasks.length > 0 && (
             <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
               <h3 className="font-bold text-slate-800 mb-4 flex items-center">
                 <CheckSquare className="w-5 h-5 mr-2 text-slate-400" />
                 Recently Completed
               </h3>
               <div className="space-y-3">
                 {completedTasks.map(item => (
                   <div key={item.id} className="flex justify-between items-center p-3 hover:bg-slate-50 rounded-xl transition-colors cursor-default">
                      <span className="font-medium text-slate-600 text-sm truncate pr-4">{item.title}</span>
                      <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-md uppercase tracking-wide">Done</span>
                   </div>
                 ))}
               </div>
             </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default VolunteerDashboard;