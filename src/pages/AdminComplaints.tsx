import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGrievance } from '../context/GrievanceContext';
import { useLanguage } from '../context/LanguageContext';
import { categories } from '../data/categories';
import { ArrowRight, Filter, Search } from 'lucide-react';
export function AdminComplaints() {
  const { grievances } = useGrievance();
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [filter, setFilter] = useState<
    'all' | 'pending' | 'in-progress' | 'resolved'>(
    'all');
  const [search, setSearch] = useState('');
  const filteredGrievances = grievances.
  filter((g) => {
    if (filter !== 'all' && g.status !== filter) return false;
    if (
    search &&
    !g.trackingId.includes(search.toUpperCase()) &&
    !g.description.toLowerCase().includes(search.toLowerCase()))

    return false;
    return true;
  }).
  sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  const counts = {
    all: grievances.length,
    pending: grievances.filter((g) => g.status === 'pending').length,
    inProgress: grievances.filter((g) => g.status === 'in-progress').length,
    resolved: grievances.filter((g) => g.status === 'resolved').length
  };
  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-12">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              {t('complaints')}
            </h1>
            <p className="text-gray-500 mt-1">
              Manage and track all reported grievances
            </p>
          </div>

          <div className="relative">
            <Search
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
              size={20} />
            
            <input
              type="text"
              placeholder="Search ID or description..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 pr-4 py-2 rounded-xl border border-gray-200 focus:border-teal focus:ring-teal w-full md:w-64" />
            
          </div>
        </div>

        {/* Filters */}
        <div className="flex space-x-2 mb-6 overflow-x-auto pb-2">
          {[
          {
            id: 'all',
            label: 'All',
            count: counts.all
          },
          {
            id: 'pending',
            label: 'Pending',
            count: counts.pending
          },
          {
            id: 'in-progress',
            label: 'In Progress',
            count: counts.inProgress
          },
          {
            id: 'resolved',
            label: 'Resolved',
            count: counts.resolved
          }].
          map((tab) =>
          <button
            key={tab.id}
            onClick={() => setFilter(tab.id as any)}
            className={`
                px-4 py-2 rounded-lg font-medium text-sm whitespace-nowrap transition-colors flex items-center
                ${filter === tab.id ? 'bg-teal text-white shadow-sm' : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'}
              `}>
            
              {tab.label}
              <span
              className={`ml-2 px-2 py-0.5 rounded-full text-xs ${filter === tab.id ? 'bg-white/20' : 'bg-gray-100'}`}>
              
                {tab.count}
              </span>
            </button>
          )}
        </div>

        {/* Complaints Table */}
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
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
                    Language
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
                {filteredGrievances.length > 0 ?
                filteredGrievances.map((g) => {
                  const cat = categories.find((c) => c.id === g.category);
                  return (
                    <tr
                      key={g.id}
                      className="hover:bg-gray-50 transition-colors cursor-pointer"
                      onClick={() => navigate(`/admin/complaints/${g.id}`)}>
                      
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
                        <td className="px-6 py-4 whitespace-nowrap text-gray-600 text-sm uppercase">
                          {g.language}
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
                          <ArrowRight size={16} />
                        </td>
                      </tr>);

                }) :

                <tr>
                    <td
                    colSpan={7}
                    className="px-6 py-12 text-center text-gray-500">
                    
                      <div className="flex flex-col items-center justify-center">
                        <Filter size={48} className="text-gray-300 mb-4" />
                        <p className="text-lg font-medium">
                          No complaints found
                        </p>
                        <p className="text-sm">Try adjusting your filters</p>
                      </div>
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