import React from 'react';
import { PenSquare, Search, HelpCircle } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { motion } from 'framer-motion';
export function BottomNav() {
  const location = useLocation();
  const navigate = useNavigate();
  const { t } = useLanguage();
  // Hide on admin pages, language select, and success screen
  if (
  location.pathname.includes('admin') ||
  location.pathname === '/language' ||
  location.pathname === '/success')
  {
    return null;
  }
  const tabs = [
  {
    id: 'submit',
    path: '/home',
    icon: PenSquare,
    label: 'submitGrievance'
  },
  {
    id: 'help',
    path: '/help',
    icon: HelpCircle,
    label: 'help'
  }];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-teal pb-safe pt-2 px-6 shadow-lg z-50 rounded-t-2xl">
      <div className="flex justify-around items-center h-16">
        {tabs.map((tab) => {
          const isActive = location.pathname === tab.path;
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => navigate(tab.path)}
              className="relative flex flex-col items-center justify-center w-16 h-16">
              
              <div
                className={`p-2 rounded-xl transition-colors duration-300 ${isActive ? 'bg-white/10' : ''}`}>
                
                <Icon
                  size={28}
                  className={`transition-colors duration-300 ${isActive ? 'text-marigold' : 'text-white/80'}`} />
                
              </div>
              {isActive &&
              <motion.div
                layoutId="nav-indicator"
                className="absolute -bottom-1 w-1 h-1 bg-marigold rounded-full" />

              }
            </button>);

        })}
      </div>
    </div>);

}