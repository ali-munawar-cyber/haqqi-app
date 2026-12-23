import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  LayoutDashboardIcon,
  FolderOpenIcon,
  LogOutIcon,
  MenuIcon,
  XIcon,
  Building2Icon } from
'lucide-react';
export function EntitySidebar() {
  const { entityLogout, entityName } = useAuth();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const handleLogout = () => {
    entityLogout();
    navigate('/entity/login');
  };
  const navItems = [
  {
    path: '/entity/dashboard',
    icon: LayoutDashboardIcon,
    label: 'Overview'
  },
  {
    path: '/entity/cases',
    icon: FolderOpenIcon,
    label: 'My Cases'
  }];

  return (
    <>
      {/* Mobile Header */}
      <div className="md:hidden fixed top-0 left-0 right-0 h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 z-50">
        <div className="font-bold text-xl text-[#3730A3]">
          Haqqi · {entityName}
        </div>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 text-gray-600"
          aria-label="Toggle menu">
          
          {isOpen ? <XIcon size={24} /> : <MenuIcon size={24} />}
        </button>
      </div>

      {/* Mobile Overlay */}
      {isOpen &&
      <div
        className="fixed inset-0 bg-black/50 z-40 md:hidden"
        onClick={() => setIsOpen(false)} />

      }

      {/* Sidebar */}
      <div
        className={`
        fixed top-0 left-0 bottom-0 w-64 bg-[#3730A3] text-white z-50 transition-transform duration-300 ease-in-out flex flex-col
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        md:translate-x-0 md:sticky md:top-0 md:h-screen md:flex-shrink-0
      `}>
        
        <div className="p-6 border-b border-white/10">
          <h1 className="text-2xl font-bold">Haqqi</h1>
          <p className="text-white/60 text-sm">{entityName} Portal</p>
        </div>

        <div className="mx-4 mt-4 mb-2 px-3 py-2.5 bg-white/10 rounded-xl flex items-center text-white/80 text-sm font-medium">
          <Building2Icon size={16} className="mr-2.5 flex-shrink-0" />
          <span className="truncate">{entityName}</span>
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