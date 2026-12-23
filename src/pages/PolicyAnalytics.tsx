import React from 'react';
import { useGrievance } from '../context/GrievanceContext';
import { useLanguage } from '../context/LanguageContext';
import { StatCard } from '../components/StatCard';
import { categories } from '../data/categories';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  CartesianGrid,
  Legend } from
'recharts';
import {
  FileTextIcon,
  ClockIcon,
  CheckCircleIcon,
  AlertCircleIcon } from
'lucide-react';
export function PolicyAnalytics() {
  const { grievances } = useGrievance();
  const { t } = useLanguage();
  const stats = {
    total: grievances.length,
    pending: grievances.filter((g) => g.status === 'pending').length,
    inProgress: grievances.filter((g) => g.status === 'in-progress').length,
    resolved: grievances.filter((g) => g.status === 'resolved').length
  };
  const categoryData = categories.map((cat) => ({
    name: t(cat.nameKey as any).substring(0, 15),
    count: grievances.filter((g) => g.category === cat.id).length,
    color: cat.color
  }));
  const statusData = [
  {
    name: 'Pending',
    value: stats.pending,
    color: '#E8A317'
  },
  {
    name: 'In Progress',
    value: stats.inProgress,
    color: '#6B3FA0'
  },
  {
    name: 'Resolved',
    value: stats.resolved,
    color: '#1A6B5C'
  }];

  const entityData = [
  {
    name: 'Ministry of Labour',
    count: grievances.filter((g) => g.routedEntity === 'Ministry of Labour').
    length,
    color: '#1A6B5C'
  },
  {
    name: 'Embassy',
    count: grievances.filter((g) => g.routedEntity === 'Embassy').length,
    color: '#6B3FA0'
  },
  {
    name: 'NGO',
    count: grievances.filter((g) => g.routedEntity === 'NGO').length,
    color: '#E8A317'
  }];

  const languageData = [
  {
    name: 'Arabic',
    count: grievances.filter((g) => g.language === 'ar').length,
    color: '#1B6B3A'
  },
  {
    name: 'English',
    count: grievances.filter((g) => g.language === 'en').length,
    color: '#1A6B5C'
  },
  {
    name: 'Hindi',
    count: grievances.filter((g) => g.language === 'hi').length,
    color: '#E8A317'
  },
  {
    name: 'Bengali',
    count: grievances.filter((g) => g.language === 'bn').length,
    color: '#A8201A'
  },
  {
    name: 'Urdu',
    count: grievances.filter((g) => g.language === 'ur').length,
    color: '#6B3FA0'
  },
  {
    name: 'Nepali',
    count: grievances.filter((g) => g.language === 'ne').length,
    color: '#DC143C'
  },
  {
    name: 'Tagalog',
    count: grievances.filter((g) => g.language === 'tl').length,
    color: '#D4762C'
  },
  {
    name: 'Indonesian',
    count: grievances.filter((g) => g.language === 'id').length,
    color: '#C41E3A'
  },
  {
    name: 'Malayalam',
    count: grievances.filter((g) => g.language === 'ml').length,
    color: '#2E5090'
  },
  {
    name: 'Sinhala',
    count: grievances.filter((g) => g.language === 'si').length,
    color: '#8B4513'
  },
  {
    name: 'Amharic',
    count: grievances.filter((g) => g.language === 'am').length,
    color: '#006B3F'
  }];

  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-12">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Policy Analytics</h1>
          <p className="text-gray-500 mt-1">
            Detailed insights and trends for policy decisions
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

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Category Chart */}
          <div className="bg-white p-6 rounded-2xl shadow-sm h-96 flex flex-col">
            <h3 className="text-lg font-bold text-gray-800 mb-4 flex-shrink-0">
              Complaints by Category
            </h3>
            <div className="flex-1 min-h-0">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={categoryData}
                  margin={{
                    top: 0,
                    right: 0,
                    left: -20,
                    bottom: 0
                  }}>
                  
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis
                    dataKey="name"
                    fontSize={11}
                    tick={{
                      fill: '#666'
                    }}
                    interval={0}
                    angle={-15}
                    textAnchor="end"
                    height={50} />
                  
                  <YAxis
                    fontSize={12}
                    tick={{
                      fill: '#666'
                    }} />
                  
                  <Tooltip
                    cursor={{
                      fill: 'transparent'
                    }} />
                  
                  <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                    {categoryData.map((entry, index) =>
                    <Cell key={`cell-${index}`} fill={entry.color} />
                    )}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Status Chart */}
          <div className="bg-white p-6 rounded-2xl shadow-sm h-96 flex flex-col">
            <h3 className="text-lg font-bold text-gray-800 mb-4 flex-shrink-0">
              Status Distribution
            </h3>
            <div className="flex-1 min-h-0">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={statusData}
                    innerRadius={70}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value">
                    
                    {statusData.map((entry, index) =>
                    <Cell key={`cell-${index}`} fill={entry.color} />
                    )}
                  </Pie>
                  <Tooltip />
                  <Legend verticalAlign="bottom" height={36} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Entity Chart */}
          <div className="bg-white p-6 rounded-2xl shadow-sm h-96 flex flex-col">
            <h3 className="text-lg font-bold text-gray-800 mb-4 flex-shrink-0">
              {t('complaintsByEntity')}
            </h3>
            <div className="flex-1 min-h-0">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={entityData}
                  layout="vertical"
                  margin={{
                    top: 0,
                    right: 30,
                    left: 40,
                    bottom: 0
                  }}>
                  
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                  <XAxis
                    type="number"
                    fontSize={12}
                    tick={{
                      fill: '#666'
                    }} />
                  
                  <YAxis
                    dataKey="name"
                    type="category"
                    fontSize={12}
                    tick={{
                      fill: '#666'
                    }}
                    width={120} />
                  
                  <Tooltip
                    cursor={{
                      fill: 'transparent'
                    }} />
                  
                  <Bar dataKey="count" radius={[0, 4, 4, 0]}>
                    {entityData.map((entry, index) =>
                    <Cell key={`cell-${index}`} fill={entry.color} />
                    )}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Language Chart */}
          <div className="bg-white p-6 rounded-2xl shadow-sm h-96 flex flex-col">
            <h3 className="text-lg font-bold text-gray-800 mb-4 flex-shrink-0">
              {t('complaintsByLanguage')}
            </h3>
            <div className="flex-1 min-h-0">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={languageData}
                  margin={{
                    top: 0,
                    right: 0,
                    left: -20,
                    bottom: 0
                  }}>
                  
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis
                    dataKey="name"
                    fontSize={12}
                    tick={{
                      fill: '#666'
                    }} />
                  
                  <YAxis
                    fontSize={12}
                    tick={{
                      fill: '#666'
                    }} />
                  
                  <Tooltip
                    cursor={{
                      fill: 'transparent'
                    }} />
                  
                  <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                    {languageData.map((entry, index) =>
                    <Cell key={`cell-${index}`} fill={entry.color} />
                    )}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </div>);

}