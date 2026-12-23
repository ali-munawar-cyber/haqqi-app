import React from 'react';
import { BoxIcon } from 'lucide-react';
interface StatCardProps {
  title: string;
  value: number;
  icon: BoxIcon;
  color: string;
}
export function StatCard({ title, value, icon: Icon, color }: StatCardProps) {
  return (
    <div
      className="p-6 rounded-2xl shadow-sm text-white flex items-center justify-between"
      style={{
        backgroundColor: color
      }}>
      
      <div>
        <p className="text-white/80 text-sm font-medium mb-1">{title}</p>
        <h3 className="text-3xl font-bold">{value}</h3>
      </div>
      <div className="bg-white/20 p-3 rounded-xl backdrop-blur-sm">
        <Icon size={24} className="text-white" />
      </div>
    </div>);

}