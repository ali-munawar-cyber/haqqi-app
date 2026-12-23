import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  LayoutDashboard,
  FileText,
  PieChart,
  LogOut,
  Menu,
  X } from
'lucide-react';
export function AdminSidebar() {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };
  const navItems = [
  {
    path: '/admin/dashboard',
    icon: LayoutDashboard,
    label: 'Overview'
  },
  {
    path: '/admin/complaints',
    icon: FileText,
    label: 'Complaints'
  },
  {
    path: '/admin/analytics',
    icon: PieChart,
    label: 'Analytics'
  }];

  return (
    <>
      {/* Mobile Hamburger */}
      <div className="md:hidden fixed top-0 left-0 right-0 h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 z-50">
        <div className="font-bold text-xl text-teal">Haqqi Admin</div>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 text-gray-600">
          
          {isOpen ? <X size={24} /> : <Menu size={24} />}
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
        fixed top-0 left-0 bottom-0 w-64 bg-teal text-white z-50 transition-transform duration-300 ease-in-out flex flex-col
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        md:translate-x-0 md:sticky md:top-0 md:h-screen md:flex-shrink-0
      `}>
        
        <div className="p-6 border-b border-white/10">
          <h1 className="text-2xl font-bold">Haqqi</h1>
          <p className="text-white/60 text-sm">Admin Portal</p>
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
            
            <LogOut size={20} className="mr-3" />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </div>
    </>);

}