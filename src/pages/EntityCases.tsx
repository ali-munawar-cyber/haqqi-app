import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGrievance } from '../context/GrievanceContext';
import { useAuth } from '../context/AuthContext';
import { categories } from '../data/categories';
import {
  ArrowRightIcon,
  FolderOpenIcon,
  SearchIcon,
  StickyNoteIcon } from
'lucide-react';
export function EntityCases() {
  const { grievances } = useGrievance();
  const { entityName } = useAuth();
  const navigate = useNavigate();
  const [filter, setFilter] = useState<
    'all' | 'pending' | 'in-progress' | 'resolved'>(
    'all');
  const [search, setSearch] = useState('');
  const myCases = grievances.filter((g) => g.routedEntity === entityName);
  const filteredCases = myCases.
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
    all: myCases.length,
    pending: myCases.filter((g) => g.status === 'pending').length,
    inProgress: myCases.filter((g) => g.status === 'in-progress').length,
    resolved: myCases.filter((g) => g.status === 'resolved').length
  };
  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-12">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">My Cases</h1>
            <p className="text-gray-500 mt-1">Cases assigned to {entityName}</p>
          </div>

          <div className="relative">
            <SearchIcon
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
              size={20} />
            
            <input
              type="text"
              placeholder="Search ID or description..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 pr-4 py-2 rounded-xl border border-gray-200 focus:border-[#3730A3] focus:ring-[#3730A3] focus:outline-none w-full md:w-64" />
            
          </div>
        </div>

        {/* Filters */}
        <div className="flex space-x-2 mb-6 overflow-x-auto pb-2">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-lg font-medium text-sm whitespace-nowrap transition-colors flex items-center
              ${filter === 'all' ? 'bg-[#3730A3] text-white shadow-sm' : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'}`}>
            
            All
            <span
              className={`ml-2 px-2 py-0.5 rounded-full text-xs ${filter === 'all' ? 'bg-white/20' : 'bg-gray-100'}`}>
              
              {counts.all}
            </span>
          </button>
          <button
            onClick={() => setFilter('pending')}
            className={`px-4 py-2 rounded-lg font-medium text-sm whitespace-nowrap transition-colors flex items-center
              ${filter === 'pending' ? 'bg-[#3730A3] text-white shadow-sm' : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'}`}>
            
            Pending
            <span
              className={`ml-2 px-2 py-0.5 rounded-full text-xs ${filter === 'pending' ? 'bg-white/20' : 'bg-gray-100'}`}>
              
              {counts.pending}
            </span>
          </button>
          <button
            onClick={() => setFilter('in-progress')}
            className={`px-4 py-2 rounded-lg font-medium text-sm whitespace-nowrap transition-colors flex items-center
              ${filter === 'in-progress' ? 'bg-[#3730A3] text-white shadow-sm' : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'}`}>
            
            In Progress
            <span
              className={`ml-2 px-2 py-0.5 rounded-full text-xs ${filter === 'in-progress' ? 'bg-white/20' : 'bg-gray-100'}`}>
              
              {counts.inProgress}
            </span>
          </button>
          <button
            onClick={() => setFilter('resolved')}
            className={`px-4 py-2 rounded-lg font-medium text-sm whitespace-nowrap transition-colors flex items-center
              ${filter === 'resolved' ? 'bg-[#3730A3] text-white shadow-sm' : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'}`}>
            
            Resolved
            <span
              className={`ml-2 px-2 py-0.5 rounded-full text-xs ${filter === 'resolved' ? 'bg-white/20' : 'bg-gray-100'}`}>
              
              {counts.resolved}
            </span>
          </button>
        </div>

        {/* Cases Table */}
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
                    Language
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
                {filteredCases.length > 0 ?
                filteredCases.map((g) => {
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
                          
                            {g.category.
                          replace(/-/g, ' ').
                          replace(/\b\w/g, (c) => c.toUpperCase())}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-gray-600 text-sm uppercase">
                          {g.language}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-gray-500 text-sm">
                          {new Date(g.date).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                          <span
                          className={`px-2 py-1 rounded-full text-xs font-medium ${(g.notes || []).length > 0 ? 'bg-[#3730A3]/10 text-[#3730A3]' : 'bg-gray-100 text-gray-400'}`}>
                          
                            {(g.notes || []).length}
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
                    colSpan={7}
                    className="px-6 py-12 text-center text-gray-500">
                    
                      <div className="flex flex-col items-center justify-center">
                        <FolderOpenIcon
                        size={48}
                        className="text-gray-300 mb-4" />
                      
                        <p className="text-lg font-medium">No cases found</p>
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