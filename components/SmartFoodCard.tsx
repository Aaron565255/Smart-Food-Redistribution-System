import React from 'react';
import { Clock, MapPin, AlertCircle, CheckCircle2, Leaf, ArrowRight, Truck, Sparkles } from 'lucide-react';
import { FoodItem, UserRole } from '../types.ts';

interface SmartFoodCardProps {
  item: FoodItem;
  userRole: UserRole;
  onAction?: (id: string) => void;
}

const SmartFoodCard: React.FC<SmartFoodCardProps> = ({ item, userRole, onAction }) => {
  const getSafetyColor = (score: number) => {
    if (score >= 90) return 'bg-gradient-to-r from-emerald-400 to-emerald-500';
    if (score >= 70) return 'bg-gradient-to-r from-yellow-400 to-amber-500';
    return 'bg-gradient-to-r from-red-400 to-red-500';
  };

  const getSafetyText = (score: number) => {
    if (score >= 90) return 'text-emerald-600';
    if (score >= 70) return 'text-amber-600';
    return 'text-red-600';
  };

  const statusConfig = {
    available: { color: 'bg-emerald-100 text-emerald-700', label: 'Available' },
    reserved: { color: 'bg-amber-100 text-amber-700', label: 'Reserved' },
    picked_up: { color: 'bg-blue-100 text-blue-700', label: 'In Transit' },
    delivered: { color: 'bg-slate-100 text-slate-600', label: 'Delivered' },
  };

  const config = statusConfig[item.status];

  return (
    <div className="group bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-slate-200/50 hover:-translate-y-1 transition-all duration-300 flex flex-col h-full overflow-hidden relative">
      
      {/* Image Section */}
      <div className="relative h-52 overflow-hidden bg-slate-100">
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent z-10" />
        <img 
          src={item.imageUrl} 
          alt={item.title} 
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out" 
        />
        
        {/* Floating Status Badge */}
        <div className="absolute top-4 right-4 z-20">
          <span className={`px-3 py-1.5 rounded-full text-xs font-bold tracking-wide shadow-sm backdrop-blur-md border border-white/20 ${config.color}`}>
            {config.label}
          </span>
        </div>

        {/* Content Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-5 z-20 text-white">
           <h3 className="text-xl font-bold leading-snug mb-1 drop-shadow-md">{item.title}</h3>
           <div className="flex items-center opacity-90 text-sm font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-white mr-2"></span>
              {item.donorName}
           </div>
        </div>
      </div>

      {/* Body Section */}
      <div className="p-5 flex-grow flex flex-col gap-5">
        
        {/* Meta Grid */}
        <div className="grid grid-cols-2 gap-4">
           <div className="flex flex-col">
             <span className="text-xs text-slate-400 font-medium uppercase tracking-wider mb-1">Distance</span>
             <div className="flex items-center text-slate-700 text-sm font-semibold">
               <MapPin className="w-3.5 h-3.5 mr-1.5 text-emerald-500" />
               {item.distance} km
             </div>
           </div>
           <div className="flex flex-col text-right">
             <span className="text-xs text-slate-400 font-medium uppercase tracking-wider mb-1">Quantity</span>
             <div className="text-slate-700 text-sm font-bold">
               {item.quantity}
             </div>
           </div>
        </div>

        {/* AI Insight / Safety Score */}
        <div className="bg-slate-50/80 rounded-2xl p-4 border border-slate-100">
          <div className="flex justify-between items-end mb-2">
            <span className="text-xs font-bold text-slate-500 flex items-center uppercase tracking-wide">
              <Sparkles className="w-3 h-3 mr-1.5 text-purple-500" /> AI Safety Score
            </span>
            <span className={`text-sm font-bold ${getSafetyText(item.safetyScore)}`}>
              {item.safetyScore}/100
            </span>
          </div>
          
          <div className="h-2 w-full bg-slate-200 rounded-full overflow-hidden mb-3">
            <div 
              className={`h-full rounded-full transition-all duration-1000 ease-out ${getSafetyColor(item.safetyScore)}`} 
              style={{ width: `${item.safetyScore}%` }}
            />
          </div>
          
          {item.matchReason && (
            <div className="flex gap-2 items-start">
               <AlertCircle className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
               <p className="text-xs text-slate-600 leading-relaxed font-medium">
                 {item.matchReason}
               </p>
            </div>
          )}
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          <span className="px-2.5 py-1 bg-slate-100 text-slate-500 text-[10px] font-bold uppercase tracking-wide rounded-md">
            {item.type}
          </span>
          {item.tags.map(tag => (
            <span key={tag} className="px-2.5 py-1 bg-emerald-50 text-emerald-600 text-[10px] font-bold uppercase tracking-wide rounded-md">
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Action Footer */}
      <div className="p-4 border-t border-slate-100 bg-slate-50/30">
        {userRole === 'ngo' && item.status === 'available' && (
          <button 
            onClick={() => onAction && onAction(item.id)}
            className="w-full group/btn flex items-center justify-center py-3 px-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-semibold transition-all shadow-lg shadow-emerald-200 hover:shadow-emerald-300 transform hover:-translate-y-0.5"
          >
            Claim Donation
            <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
          </button>
        )}
        
        {userRole === 'volunteer' && item.status === 'reserved' && (
          <button 
            onClick={() => onAction && onAction(item.id)}
            className="w-full flex items-center justify-center py-3 px-4 bg-purple-600 hover:bg-purple-700 text-white rounded-xl font-semibold transition-all shadow-lg shadow-purple-200 hover:shadow-purple-300 transform hover:-translate-y-0.5"
          >
            Start Pickup
            <Truck className="w-4 h-4 ml-2" />
          </button>
        )}

        {userRole === 'volunteer' && item.status === 'picked_up' && (
          <button 
            onClick={() => onAction && onAction(item.id)}
            className="w-full flex items-center justify-center py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold transition-all shadow-lg shadow-blue-200 hover:shadow-blue-300 transform hover:-translate-y-0.5"
          >
            Confirm Delivery
            <CheckCircle2 className="w-4 h-4 ml-2" />
          </button>
        )}

        {/* Read-only / Info states */}
        {userRole === 'donor' && (
           <div className="flex items-center justify-center text-xs font-semibold text-slate-400 py-2">
              <Clock className="w-3.5 h-3.5 mr-1.5" />
              Expires {new Date(item.expiryTime).toLocaleDateString()}
           </div>
        )}
        
        {userRole === 'ngo' && item.status !== 'available' && (
           <div className="text-center text-sm font-medium text-slate-400 py-2">
             Currently Unavailable
           </div>
        )}
      </div>
    </div>
  );
};

export default SmartFoodCard;