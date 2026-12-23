import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  LayoutDashboardIcon,
  FileTextIcon,
  PieChartIcon,
  LogOutIcon,
  MenuIcon,
  XIcon,
  EyeIcon } from
'lucide-react';
export function PolicySidebar() {
  const { policyLogout } = useAuth();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const handleLogout = () => {
    policyLogout();
    navigate('/policy/login');
  };
  const navItems = [
  {
    path: '/policy/dashboard',
    icon: LayoutDashboardIcon,
    label: 'Overview'
  },
  {
    path: '/policy/complaints',
    icon: FileTextIcon,
    label: 'Complaints'
  },
  {
    path: '/policy/analytics',
    icon: PieChartIcon,
    label: 'Analytics'
  }];

  return (
    <>
      {/* Mobile Hamburger */}
      <div className="md:hidden fixed top-0 left-0 right-0 h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 z-50">
        <div className="font-bold text-xl text-[#2D3748]">Haqqi Policy</div>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 text-gray-600"
          aria-label="Toggle menu">
          
          {isOpen ? <XIcon size={24} /> : <MenuIcon size={24} />}
        </button>
      </div>

      {/* Sidebar Overlay for Mobile */}
      {isOpen &&
      <div
        className="fixed inset-0 bg-black/50 z-40 md:hidden"
        onClick={() => setIsOpen(false)} />

      }

      {/* Sidebar Container */}
      <div
        className={`
        fixed top-0 left-0 bottom-0 w-64 bg-[#2D3748] text-white z-50 transition-transform duration-300 ease-in-out flex flex-col
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        md:translate-x-0 md:sticky md:top-0 md:h-screen md:flex-shrink-0
      `}>
        
        <div className="p-6 border-b border-white/10">
          <h1 className="text-2xl font-bold">Haqqi</h1>
          <p className="text-white/60 text-sm">Policy Maker Portal</p>
        </div>

        <div className="mx-4 mt-4 mb-2 px-3 py-2 bg-white/5 rounded-lg flex items-center text-white/50 text-xs font-medium uppercase tracking-wider">
          <EyeIcon size={14} className="mr-2 flex-shrink-0" />
          Read-Only Access
        </div>

        <nav className="p-4 space-y-2 flex-1 overflow-y-auto">
          {navItems.map((item) =>
          <NavLink
            key={item.label}
            to={item.path}
            onClick={() => setIsOpen(false)}
            className={({ isActive }) => `
                flex items-center w-full px-4 py-3 rounded-xl transition-colors text-left
                ${isActive ? 'bg-white/20 text-white' : 'text-white/70 hover:bg-white/10 hover:text-white'}
              `}>
            
              <item.icon size={20} className="mr-3 flex-shrink-0" />
              <span className="font-medium">{item.label}</span>
            </NavLink>
          )}
        </nav>

        <div className="p-4 border-t border-white/10">
          <button
            onClick={handleLogout}
            className="flex items-center w-full px-4 py-3 text-white/70 hover:text-white hover:bg-white/10 rounded-xl transition-colors">
            
            <LogOutIcon size={20} className="mr-3" />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </div>
    </>);

}