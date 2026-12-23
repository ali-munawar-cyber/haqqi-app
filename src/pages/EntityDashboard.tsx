import React from 'react';
import { useGrievance } from '../context/GrievanceContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { StatCard } from '../components/StatCard';
import { categories } from '../data/categories';
import {
  FolderOpenIcon,
  ClockIcon,
  CheckCircleIcon,
  AlertCircleIcon,
  ArrowRightIcon,
  AlertTriangleIcon } from
'lucide-react';
export function EntityDashboard() {
  const { grievances } = useGrievance();
  const { entityName } = useAuth();
  const navigate = useNavigate();
  const myCases = grievances.filter((g) => g.routedEntity === entityName);
  const stats = {
    total: myCases.length,
    pending: myCases.filter((g) => g.status === 'pending').length,
    inProgress: myCases.filter((g) => g.status === 'in-progress').length,
    resolved: myCases.filter((g) => g.status === 'resolved').length
  };
  const urgentCases = myCases.
  filter((g) => g.status === 'pending').
  sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()).
  slice(0, 3);
  const recentCases = [...myCases].
  sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).
  slice(0, 5);
  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-12">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Overview</h1>
          <p className="text-gray-500 mt-1">Welcome back, {entityName}</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Assigned Cases"
            value={stats.total}
            icon={FolderOpenIcon}
            color="#3730A3" />
          
          <StatCard
            title="Pending"
            value={stats.pending}
            icon={ClockIcon}
            color="#E8A317" />
          
          <StatCard
            title="In Progress"
            value={stats.inProgress}
            icon={AlertCircleIcon}
            color="#6B3FA0" />
          
          <StatCard
            title="Resolved"
            value={stats.resolved}
            icon={CheckCircleIcon}
            color="#1A6B5C" />
          
        </div>

        {/* Urgent Cases */}
        {urgentCases.length > 0 &&
        <div className="mb-8">
            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6">
              <h3 className="text-lg font-bold text-amber-800 mb-4 flex items-center">
                <AlertTriangleIcon size={20} className="mr-2" />
                Needs Your Attention
              </h3>
              <div className="space-y-3">
                {urgentCases.map((g) => {
                const cat = categories.find((c) => c.id === g.category);
                const daysAgo = Math.floor(
                  (Date.now() - new Date(g.date).getTime()) / (
                  1000 * 60 * 60 * 24)
                );
                return (
                  <button
                    key={g.id}
                    onClick={() => navigate(`/entity/cases/${g.id}`)}
                    className="w-full bg-white p-4 rounded-xl flex items-center justify-between shadow-sm hover:shadow-md transition-shadow text-left">
                    
                      <div className="flex items-center min-w-0">
                        <div
                        className="w-10 h-10 rounded-lg flex items-center justify-center mr-3 flex-shrink-0 text-white"
                        style={{
                          backgroundColor: cat?.color || '#666'
                        }}>
                        
                          {cat && <cat.icon size={18} />}
                        </div>
                        <div className="min-w-0">
                          <p className="font-bold text-gray-900 text-sm">
                            {g.trackingId}
                          </p>
                          <p className="text-gray-500 text-xs truncate">
                            {g.description}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center ml-3 flex-shrink-0">
                        <span className="text-xs text-amber-600 font-medium mr-2">
                          {daysAgo === 0 ? 'Today' : `${daysAgo}d ago`}
                        </span>
                        <ArrowRightIcon size={14} className="text-gray-400" />
                      </div>
                    </button>);

              })}
              </div>
            </div>
          </div>
        }

        {/* Quick Action */}
        <div className="mb-8">
          <button
            onClick={() => navigate('/entity/cases')}
            className="w-full bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow flex items-center justify-between group">
            
            <div className="flex items-center">
              <div className="w-12 h-12 bg-[#3730A3]/10 rounded-xl flex items-center justify-center mr-4 text-[#3730A3]">
                <FolderOpenIcon size={24} />
              </div>
              <div className="text-left">
                <h3 className="font-bold text-gray-900">View All My Cases</h3>
                <p className="text-sm text-gray-500">
                  {stats.pending} pending · {stats.inProgress} in progress ·{' '}
                  {stats.resolved} resolved
                </p>
              </div>
            </div>
            <ArrowRightIcon className="text-gray-400 group-hover:text-[#3730A3] transition-colors" />
          </button>
        </div>

        {/* Recent Cases Table */}
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <div className="p-6 border-b border-gray-100 flex justify-between items-center">
            <h3 className="text-lg font-bold text-gray-800">Recent Cases</h3>
            <button
              onClick={() => navigate('/entity/cases')}
              className="text-sm font-medium text-[#3730A3] hover:text-[#3730A3]/80 flex items-center">
              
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
                    Date
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    Notes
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
                {recentCases.length > 0 ?
                recentCases.map((g) => {
                  const cat = categories.find((c) => c.id === g.category);
                  return (
                    <tr
                      key={g.id}
                      className="hover:bg-gray-50 transition-colors cursor-pointer"
                      onClick={() => navigate(`/entity/cases/${g.id}`)}>
                      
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
                          
                            {cat?.nameKey ?
                          g.category.
                          replace(/-/g, ' ').
                          replace(/\b\w/g, (c) => c.toUpperCase()) :
                          g.category}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-gray-500 text-sm">
                          {new Date(g.date).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                          <span
                          className={`px-2 py-1 rounded-full text-xs font-medium ${(g.notes || []).length > 0 ? 'bg-[#3730A3]/10 text-[#3730A3]' : 'bg-gray-100 text-gray-400'}`}>
                          
                            {(g.notes || []).length}{' '}
                            {(g.notes || []).length === 1 ? 'note' : 'notes'}
                          </span>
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

                }) :

                <tr>
                    <td
                    colSpan={6}
                    className="px-6 py-12 text-center text-gray-500">
                    
                      <FolderOpenIcon
                      size={48}
                      className="text-gray-300 mx-auto mb-4" />
                    
                      <p className="text-lg font-medium">No cases assigned</p>
                      <p className="text-sm">
                        Cases routed to {entityName} will appear here
                      </p>
                    </td>
                  </tr>
                }
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>);

}