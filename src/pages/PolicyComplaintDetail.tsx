import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useGrievance } from '../context/GrievanceContext';
import { useLanguage } from '../context/LanguageContext';
import { categories } from '../data/categories';
import {
  ArrowLeftIcon,
  MapPinIcon,
  PhoneIcon,
  CalendarIcon,
  ShieldIcon,
  Building2Icon,
  FileTextIcon,
  GlobeIcon,
  EyeIcon } from
'lucide-react';
import { AttachmentViewer } from '../components/AttachmentViewer';
export function PolicyComplaintDetail() {
  const { id } = useParams<{
    id: string;
  }>();
  const navigate = useNavigate();
  const { getGrievanceById } = useGrievance();
  const { t } = useLanguage();
  const grievance = getGrievanceById(id || '');
  const languageNames: Record<string, string> = {
    en: 'English',
    hi: 'Hindi',
    bn: 'Bengali',
    ur: 'Urdu',
    tl: 'Tagalog',
    ar: 'Arabic',
    ne: 'Nepali',
    id: 'Indonesian',
    am: 'Amharic',
    ml: 'Malayalam',
    si: 'Sinhala'
  };
  const rtlLanguages = ['ar', 'ur'];
  if (!grievance) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500">Complaint not found</p>
      </div>);

  }
  const category = categories.find((c) => c.id === grievance.category);
  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-12">
      <div className="max-w-4xl mx-auto">
        <button
          onClick={() => navigate('/policy/complaints')}
          className="flex items-center text-gray-500 hover:text-[#2D3748] mb-6 transition-colors">
          
          <ArrowLeftIcon size={20} className="mr-2" />
          {t('backToList')}
        </button>

        {/* Read-only banner */}
        <div className="bg-gray-100 border border-gray-200 rounded-xl px-4 py-3 mb-6 flex items-center text-gray-600 text-sm">
          <EyeIcon size={16} className="mr-2 flex-shrink-0" />
          Read-only view — Policy makers cannot modify complaint data
        </div>

        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          {/* Header */}
          <div className="p-8 border-b border-gray-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-3xl font-bold text-gray-900">
                  {grievance.trackingId}
                </h1>
                {grievance.anonymous &&
                <span className="px-3 py-1 bg-gray-100 text-gray-600 text-xs font-bold uppercase tracking-wider rounded-full flex items-center">
                    <ShieldIcon size={12} className="mr-1" /> Anonymous
                  </span>
                }
              </div>
              <div className="flex items-center text-gray-500 text-sm">
                <CalendarIcon size={16} className="mr-2" />
                {new Date(grievance.date).toLocaleString()}
              </div>
            </div>

            {/* Read-only status badge */}
            <div className="flex items-center gap-3">
              <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                Status:
              </span>
              <span
                className={`px-4 py-2 inline-flex text-sm font-bold rounded-xl
                ${grievance.status === 'resolved' ? 'bg-teal/10 text-teal' : grievance.status === 'in-progress' ? 'bg-purple/10 text-purple' : 'bg-marigold/10 text-marigold'}`}>
                
                {grievance.status === 'in-progress' ?
                'In Progress' :
                grievance.status === 'resolved' ?
                'Resolved' :
                'Pending'}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-gray-100">
            {/* Sidebar Details */}
            <div className="p-8 space-y-6 bg-gray-50/50">
              <div>
                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-2">
                  Category
                </label>
                <div className="flex items-center p-3 bg-white rounded-xl border border-gray-200 shadow-sm">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center mr-3 text-white"
                    style={{
                      backgroundColor: category?.color
                    }}>
                    
                    {category && <category.icon size={20} />}
                  </div>
                  <span className="font-bold text-gray-800">
                    {category ? t(category.nameKey as any) : grievance.category}
                  </span>
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-2">
                  Routed To
                </label>
                <div className="flex items-center p-3 bg-white rounded-xl border border-gray-200 shadow-sm">
                  <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center mr-3 text-blue-600">
                    <Building2Icon size={20} />
                  </div>
                  <span className="font-bold text-gray-800">
                    {grievance.routedEntity}
                  </span>
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-2">
                  Language
                </label>
                <div className="flex items-center p-3 bg-white rounded-xl border border-gray-200 shadow-sm">
                  <div className="w-10 h-10 rounded-full bg-purple/10 flex items-center justify-center mr-3 text-purple">
                    <GlobeIcon size={20} />
                  </div>
                  <span className="font-bold text-gray-800 uppercase">
                    {grievance.language}
                  </span>
                </div>
              </div>
            </div>

            {/* Main Content */}
            <div className="col-span-2 p-8 space-y-8">
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                  <FileTextIcon size={20} className="mr-2 text-[#2D3748]" />
                  Description
                </h3>
                <div className="bg-gray-50 p-6 rounded-xl text-gray-700 leading-relaxed border border-gray-100">
                  {grievance.description}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-sm font-bold text-gray-900 mb-3 flex items-center">
                    <MapPinIcon size={18} className="mr-2 text-crimson" />
                    Location
                  </h3>
                  <p className="text-gray-600 ml-6">
                    {grievance.location || 'Not provided'}
                  </p>
                </div>

                <div>
                  <h3 className="text-sm font-bold text-gray-900 mb-3 flex items-center">
                    <PhoneIcon size={18} className="mr-2 text-purple" />
                    Contact Info
                  </h3>
                  <p className="text-gray-600 ml-6">
                    {grievance.anonymous ?
                    <span className="italic text-gray-400">
                        Hidden (Anonymous)
                      </span> :

                    grievance.contact || 'Not provided'
                    }
                  </p>
                </div>
              </div>

              {grievance.uploadedFiles.length > 0 &&
              <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-4">
                    Attachments
                    <span className="ml-2 text-sm font-normal text-gray-400">
                      ({grievance.uploadedFiles.length})
                    </span>
                  </h3>
                  <AttachmentViewer files={grievance.uploadedFiles} />
                </div>
              }
            </div>
          </div>
        </div>
      </div>
    </div>);

}