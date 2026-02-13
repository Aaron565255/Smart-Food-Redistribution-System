import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, LogOut, Leaf, LayoutDashboard, Truck, Heart, BarChart, ChevronRight } from 'lucide-react';
import { UserRole } from '../types.ts';

interface LayoutProps {
  children: React.ReactNode;
  userRole: UserRole;
  onLogout: () => void;
}

const Layout: React.FC<LayoutProps> = ({ children, userRole, onLogout }) => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const getNavLinks = () => {
    const common = [{ label: 'Impact', path: '/analytics', icon: <BarChart className="w-4 h-4" /> }];
    
    switch (userRole) {
      case 'donor':
        return [
          { label: 'Dashboard', path: '/donor', icon: <LayoutDashboard className="w-4 h-4" /> },
          ...common
        ];
      case 'ngo':
        return [
          { label: 'Find Food', path: '/ngo', icon: <Heart className="w-4 h-4" /> },
          ...common
        ];
      case 'volunteer':
        return [
          { label: 'Tasks', path: '/volunteer', icon: <Truck className="w-4 h-4" /> },
          ...common
        ];
      default:
        return common;
    }
  };

  const navLinks = getNavLinks();

  return (
    <div className="min-h-screen flex flex-col text-slate-800">
      {/* Navbar */}
      <nav 
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled || isMenuOpen ? 'glass-nav shadow-sm' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            {/* Logo */}
            <div className="flex items-center cursor-pointer group" onClick={() => navigate('/')}>
              <div className="relative">
                <div className="absolute inset-0 bg-emerald-400 blur-lg opacity-20 group-hover:opacity-40 transition-opacity rounded-full"></div>
                <div className="bg-gradient-to-br from-emerald-500 to-teal-600 p-2.5 rounded-xl text-white shadow-lg shadow-emerald-200 relative">
                  <Leaf className="w-6 h-6" />
                </div>
              </div>
              <span className="ml-3 text-xl font-bold tracking-tight text-slate-900 group-hover:text-emerald-700 transition-colors">
                FoodBridge
              </span>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center space-x-2">
              {userRole && navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`flex items-center px-4 py-2.5 rounded-full text-sm font-medium transition-all duration-200 ${
                    location.pathname === link.path
                      ? 'bg-emerald-50 text-emerald-700 shadow-sm border border-emerald-100'
                      : 'text-slate-600 hover:text-emerald-600 hover:bg-slate-50'
                  }`}
                >
                  <span className="mr-2 opacity-80">{link.icon}</span>
                  {link.label}
                </Link>
              ))}
              
              <div className="w-px h-6 bg-slate-200 mx-4" />

              {userRole ? (
                <button
                  onClick={onLogout}
                  className="flex items-center px-5 py-2.5 border border-slate-200 rounded-full text-sm font-semibold text-slate-600 hover:bg-red-50 hover:text-red-600 hover:border-red-100 transition-all"
                >
                  <LogOut className="w-4 h-4 mr-2" />
                  Sign Out
                </button>
              ) : (
                <Link
                  to="/auth"
                  className="group relative px-6 py-2.5 rounded-full bg-slate-900 text-white text-sm font-semibold overflow-hidden shadow-lg shadow-slate-200 transition-all hover:shadow-xl hover:-translate-y-0.5"
                >
                  <span className="relative z-10 group-hover:pr-2 transition-all">Get Started</span>
                  <ChevronRight className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all z-10" />
                </Link>
              )}
            </div>

            {/* Mobile Menu Button */}
            <div className="flex items-center md:hidden">
              <button
                onClick={toggleMenu}
                className="p-2.5 rounded-xl text-slate-500 hover:bg-slate-100 active:bg-slate-200 transition-colors focus:outline-none"
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden glass-panel border-t border-slate-100 absolute w-full animate-fade-in">
            <div className="px-4 pt-4 pb-6 space-y-2">
              {userRole && navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsMenuOpen(false)}
                  className={`flex items-center p-4 rounded-xl text-base font-medium border transition-all ${
                    location.pathname === link.path
                      ? 'bg-emerald-50 border-emerald-100 text-emerald-700'
                      : 'bg-white border-slate-100 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <span className="p-2 bg-white rounded-lg shadow-sm mr-4 text-emerald-600">
                    {link.icon}
                  </span>
                  {link.label}
                </Link>
              ))}
              <div className="pt-4 border-t border-slate-100 mt-4">
                {userRole ? (
                  <button
                    onClick={() => {
                      onLogout();
                      setIsMenuOpen(false);
                    }}
                    className="w-full flex items-center justify-center px-4 py-3.5 rounded-xl text-base font-semibold text-red-600 bg-red-50 hover:bg-red-100 transition-colors"
                  >
                    <LogOut className="w-5 h-5 mr-2" />
                    Sign Out
                  </button>
                ) : (
                  <Link
                    to="/auth"
                    onClick={() => setIsMenuOpen(false)}
                    className="block w-full text-center px-4 py-3.5 rounded-xl text-base font-bold text-white bg-slate-900 shadow-lg"
                  >
                    Log In / Register
                  </Link>
                )}
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="flex-grow pt-24 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl w-full mx-auto">
        <div className="animate-fade-in">
          {children}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-100 mt-auto">
        <div className="max-w-7xl mx-auto py-10 px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-center space-x-2">
               <div className="bg-slate-100 p-1.5 rounded-lg text-slate-400">
                <Leaf className="w-4 h-4" />
               </div>
               <span className="text-slate-500 text-sm font-medium">© 2024 FoodBridge Inc.</span>
            </div>
            <div className="flex flex-wrap gap-6 md:gap-8">
              {['Privacy Policy', 'Terms of Service', 'Support', 'GitHub'].map(item => (
                <span key={item} className="text-slate-400 text-sm hover:text-emerald-600 cursor-pointer transition-colors font-medium">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;