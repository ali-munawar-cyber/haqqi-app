import React from 'react';
import { useGrievance } from '../context/GrievanceContext';
import { useLanguage } from '../context/LanguageContext';
import { useNavigate } from 'react-router-dom';
import { StatCard } from '../components/StatCard';
import { categories } from '../data/categories';
import {
  FileTextIcon,
  ClockIcon,
  CheckCircleIcon,
  AlertCircleIcon,
  ArrowRightIcon,
  PieChartIcon,
  LayoutListIcon } from
'lucide-react';
export function PolicyDashboard() {
  const { grievances } = useGrievance();
  const { t } = useLanguage();
  const navigate = useNavigate();
  const stats = {
    total: grievances.length,
    pending: grievances.filter((g) => g.status === 'pending').length,
    inProgress: grievances.filter((g) => g.status === 'in-progress').length,
    resolved: grievances.filter((g) => g.status === 'resolved').length
  };
  const recentComplaints = [...grievances].
  sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).
  slice(0, 5);
  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-12">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Policy Insights</h1>
          <p className="text-gray-500 mt-1">
            Read-only overview of grievance data
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            title={t('totalComplaints')}
            value={stats.total}
            icon={FileTextIcon}
            color="#4A7C59" />
          
          <StatCard
            title={t('pending')}
            value={stats.pending}
            icon={ClockIcon}
            color="#E8A317" />
          
          <StatCard
            title={t('inProgress')}
            value={stats.inProgress}
            icon={AlertCircleIcon}
            color="#6B3FA0" />
          
          <StatCard
            title={t('resolved')}
            value={stats.resolved}
            icon={CheckCircleIcon}
            color="#1A6B5C" />
          
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <button
            onClick={() => navigate('/policy/complaints')}
            className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow flex items-center justify-between group">
            
            <div className="flex items-center">
              <div className="w-12 h-12 bg-[#2D3748]/10 rounded-xl flex items-center justify-center mr-4 text-[#2D3748]">
                <LayoutListIcon size={24} />
              </div>
              <div className="text-left">
                <h3 className="font-bold text-gray-900">View All Complaints</h3>
                <p className="text-sm text-gray-500">
                  Browse reported grievances
                </p>
              </div>
            </div>
            <ArrowRightIcon className="text-gray-400 group-hover:text-[#2D3748] transition-colors" />
          </button>

          <button
            onClick={() => navigate('/policy/analytics')}
            className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow flex items-center justify-between group">
            
            <div className="flex items-center">
              <div className="w-12 h-12 bg-purple/10 rounded-xl flex items-center justify-center mr-4 text-purple">
                <PieChartIcon size={24} />
              </div>
              <div className="text-left">
                <h3 className="font-bold text-gray-900">View Analytics</h3>
                <p className="text-sm text-gray-500">See trends and insights</p>
              </div>
            </div>
            <ArrowRightIcon className="text-gray-400 group-hover:text-purple transition-colors" />
          </button>
        </div>

        {/* Recent Complaints Table */}
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <div className="p-6 border-b border-gray-100 flex justify-between items-center">
            <h3 className="text-lg font-bold text-gray-800">
              Recent Complaints
            </h3>
            <button
              onClick={() => navigate('/policy/complaints')}
              className="text-sm font-medium text-[#2D3748] hover:text-[#2D3748]/80 flex items-center">
              
              View All <ArrowRightIcon size={14} className="ml-1" />
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    ID
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    Category
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    Entity
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    Date
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {recentComplaints.map((g) => {
                  const cat = categories.find((c) => c.id === g.category);
                  return (
                    <tr
                      key={g.id}
                      className="hover:bg-gray-50 transition-colors cursor-pointer"
                      onClick={() => navigate(`/policy/complaints/${g.id}`)}>
                      
                      <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900">
                        {g.trackingId}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="flex items-center">
                          <div
                            className="w-2 h-2 rounded-full mr-2"
                            style={{
                              backgroundColor: cat?.color
                            }} />
                          
                          {cat ? t(cat.nameKey as any) : g.category}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-gray-600 text-sm">
                        {g.routedEntity}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-gray-500 text-sm">
                        {new Date(g.date).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full 
                          ${g.status === 'resolved' ? 'bg-teal/10 text-teal' : g.status === 'in-progress' ? 'bg-purple/10 text-purple' : 'bg-marigold/10 text-marigold'}`}>
                          
                          {g.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400">
                        <ArrowRightIcon size={16} />
                      </td>
                    </tr>);

                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>);

}