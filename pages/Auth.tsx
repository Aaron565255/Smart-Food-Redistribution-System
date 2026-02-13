import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserRole } from '../types.ts';
import { Store, Heart, Truck, Check } from 'lucide-react';

interface AuthProps {
  onLogin: (role: UserRole) => void;
}

const Auth: React.FC<AuthProps> = ({ onLogin }) => {
  const [selectedRole, setSelectedRole] = useState<UserRole>('donor');
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate login delay
    setTimeout(() => {
      onLogin(selectedRole);
      
      // Redirect based on role
      if (selectedRole === 'donor') navigate('/donor');
      else if (selectedRole === 'ngo') navigate('/ngo');
      else if (selectedRole === 'volunteer') navigate('/volunteer');
    }, 800);
  };

  const roles = [
    { id: 'donor', label: 'Food Donor', icon: <Store className="w-6 h-6"/>, desc: 'Restaurants, Markets' },
    { id: 'ngo', label: 'NGO / Charity', icon: <Heart className="w-6 h-6"/>, desc: 'Food Banks, Shelters' },
    { id: 'volunteer', label: 'Volunteer', icon: <Truck className="w-6 h-6"/>, desc: 'Drivers, Helpers' },
  ];

  return (
    <div className="min-h-[calc(100vh-140px)] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-100">
        
        {/* Left Side - Form */}
        <div className="p-8 md:p-12 lg:p-16 flex flex-col justify-center">
          <div className="mb-10">
            <h2 className="text-3xl font-bold text-slate-900 mb-3">
              {isLogin ? 'Welcome Back' : 'Join FoodBridge'}
            </h2>
            <p className="text-slate-500 font-medium">
              {isLogin ? 'Sign in to continue your mission.' : 'Select your role to get started.'}
            </p>
          </div>

          <form onSubmit={handleAuth} className="space-y-6">
            
            {!isLogin && (
               <div className="space-y-3 mb-8">
                 <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">I am a...</label>
                 <div className="grid grid-cols-1 gap-3">
                   {roles.map((role) => (
                     <div 
                        key={role.id}
                        onClick={() => setSelectedRole(role.id as UserRole)}
                        className={`relative cursor-pointer flex items-center p-4 rounded-xl border-2 transition-all duration-200 ${
                          selectedRole === role.id 
                            ? 'border-emerald-500 bg-emerald-50/50' 
                            : 'border-slate-100 hover:border-emerald-200 hover:bg-slate-50'
                        }`}
                     >
                        <div className={`p-3 rounded-lg mr-4 ${selectedRole === role.id ? 'bg-emerald-100 text-emerald-600' : 'bg-slate-100 text-slate-500'}`}>
                           {role.icon}
                        </div>
                        <div className="flex-1">
                           <h3 className={`font-bold ${selectedRole === role.id ? 'text-slate-900' : 'text-slate-700'}`}>{role.label}</h3>
                           <p className="text-xs text-slate-500">{role.desc}</p>
                        </div>
                        {selectedRole === role.id && (
                           <div className="bg-emerald-500 rounded-full p-1 text-white">
                              <Check className="w-3 h-3" />
                           </div>
                        )}
                     </div>
                   ))}
                 </div>
               </div>
            )}

            <div className="space-y-4">
               <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Email Address</label>
                  <input 
                    type="email" 
                    required
                    className="w-full px-5 py-4 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all outline-none font-medium"
                    placeholder="name@example.com"
                  />
               </div>
               
               <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Password</label>
                  <input 
                    type="password" 
                    required
                    className="w-full px-5 py-4 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all outline-none font-medium"
                    placeholder="••••••••"
                  />
               </div>
            </div>

            <button 
              type="submit"
              disabled={loading}
              className="w-full py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl shadow-lg shadow-emerald-200 transition-all transform hover:scale-[1.01] flex items-center justify-center"
            >
              {loading ? (
                <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : (
                isLogin ? 'Sign In' : 'Create Account'
              )}
            </button>
          </form>

          <div className="mt-8 text-center border-t border-slate-100 pt-6">
            <p className="text-slate-500 font-medium">
              {isLogin ? "Don't have an account?" : "Already have an account?"}
              <button 
                onClick={() => setIsLogin(!isLogin)}
                className="ml-2 text-emerald-600 font-bold hover:underline"
              >
                {isLogin ? 'Sign Up' : 'Log In'}
              </button>
            </p>
          </div>
        </div>

        {/* Right Side - Visual */}
        <div className="hidden md:block bg-slate-900 relative overflow-hidden">
          <img 
            src="https://images.unsplash.com/photo-1488459716781-31db52582fe9?auto=format&fit=crop&q=80" 
            className="absolute inset-0 w-full h-full object-cover opacity-40 mix-blend-overlay"
            alt="Food background"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/90 to-slate-900/90"></div>
          
          <div className="relative z-10 h-full flex flex-col justify-center p-12 text-white">
             <div className="mb-8 p-4 bg-white/10 backdrop-blur-md rounded-2xl w-fit border border-white/10">
                <Store className="w-8 h-8 text-emerald-400" />
             </div>
             <h3 className="text-4xl font-extrabold mb-6 leading-tight">Changing the way we share food.</h3>
             <p className="text-lg text-slate-300 leading-relaxed opacity-90">
               Join thousands of donors and volunteers making a tangible difference in their local communities every single day.
             </p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Auth;