import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useGrievance } from '../context/GrievanceContext';
import { useLanguage } from '../context/LanguageContext';
import { categories } from '../data/categories';
import {
  ArrowLeft,
  MapPin,
  Phone,
  Calendar,
  Shield,
  Building2,
  FileText,
  Save,
  Globe,
  MessageSquare } from
'lucide-react';
import { AttachmentViewer } from '../components/AttachmentViewer';
export function AdminComplaintDetail() {
  const { id } = useParams<{
    id: string;
  }>();
  const navigate = useNavigate();
  const { getGrievanceById, updateStatus, setWorkerMessage } = useGrievance();
  const { t } = useLanguage();
  const grievance = getGrievanceById(id || '');
  const [status, setStatus] = useState(grievance?.status || 'pending');
  const [isSaving, setIsSaving] = useState(false);
  const [workerMsg, setWorkerMsg] = useState(grievance?.workerMessage || '');
  const [msgSaved, setMsgSaved] = useState(false);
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
  const handleSave = () => {
    setIsSaving(true);
    updateStatus(grievance.id, status);
    setTimeout(() => setIsSaving(false), 500);
  };
  const handleSaveMessage = () => {
    setWorkerMessage(grievance.id, workerMsg);
    setMsgSaved(true);
    setTimeout(() => setMsgSaved(false), 2000);
  };
  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-12">
      <div className="max-w-4xl mx-auto">
        <button
          onClick={() => navigate('/admin/complaints')}
          className="flex items-center text-gray-500 hover:text-teal mb-6 transition-colors">
          
          <ArrowLeft size={20} className="mr-2" />
          {t('backToList')}
        </button>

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
                    <Shield size={12} className="mr-1" /> Anonymous
                  </span>
                }
              </div>
              <div className="flex items-center text-gray-500 text-sm">
                <Calendar size={16} className="mr-2" />
                {new Date(grievance.date).toLocaleString()}
              </div>
            </div>

            <div className="flex items-center gap-4">
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as any)}
                className="px-4 py-2 rounded-lg border border-gray-300 focus:border-teal focus:ring-teal bg-white">
                
                <option value="pending">Pending</option>
                <option value="in-progress">In Progress</option>
                <option value="resolved">Resolved</option>
              </select>
              <button
                onClick={handleSave}
                disabled={isSaving}
                className="px-6 py-2 bg-teal text-white rounded-lg font-bold shadow-sm hover:bg-teal/90 flex items-center">
                
                <Save size={18} className="mr-2" />
                {isSaving ? 'Saving...' : 'Save'}
              </button>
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
                    <Building2 size={20} />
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
                    <Globe size={20} />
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
                  <FileText size={20} className="mr-2 text-teal" />
                  Description
                </h3>
                <div className="bg-gray-50 p-6 rounded-xl text-gray-700 leading-relaxed border border-gray-100">
                  {grievance.description}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-sm font-bold text-gray-900 mb-3 flex items-center">
                    <MapPin size={18} className="mr-2 text-crimson" />
                    Location
                  </h3>
                  <p className="text-gray-600 ml-6">
                    {grievance.location || 'Not provided'}
                  </p>
                </div>

                <div>
                  <h3 className="text-sm font-bold text-gray-900 mb-3 flex items-center">
                    <Phone size={18} className="mr-2 text-purple" />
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

              {/* Message to Worker */}
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-1 flex items-center">
                  <MessageSquare size={20} className="mr-2 text-teal" />
                  Message to Worker
                </h3>
                <p className="text-sm text-gray-400 mb-3 ml-7">
                  Visible to the worker when they track their complaint
                </p>
                <textarea
                  value={workerMsg}
                  onChange={(e) => {
                    setWorkerMsg(e.target.value);
                    setMsgSaved(false);
                  }}
                  placeholder="e.g. Please bring your contract to our office on Monday. Call 920000660 if you need help."
                  rows={4}
                  className="w-full p-4 rounded-xl border border-gray-200 focus:border-teal focus:outline-none resize-none text-sm text-gray-700" />
                
                <div className="flex justify-end mt-2">
                  <button
                    onClick={handleSaveMessage}
                    className={`px-5 py-2 rounded-lg font-bold text-sm flex items-center gap-2 transition-colors ${msgSaved ? 'bg-teal/10 text-teal' : 'bg-teal text-white hover:bg-teal/90'}`}>
                    
                    <Save size={15} />
                    {msgSaved ? 'Saved!' : 'Save Message'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>);

}