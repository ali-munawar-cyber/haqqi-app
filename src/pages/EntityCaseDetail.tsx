import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useGrievance } from '../context/GrievanceContext';
import { useAuth } from '../context/AuthContext';
import { categories } from '../data/categories';
import {
  ArrowLeftIcon,
  MapPinIcon,
  PhoneIcon,
  CalendarIcon,
  ShieldIcon,
  GlobeIcon,
  FileTextIcon,
  SaveIcon,
  StickyNoteIcon,
  SendIcon,
  ClockIcon,
  UserIcon,
  MessageSquareIcon } from
'lucide-react';
import { AttachmentViewer } from '../components/AttachmentViewer';
export function EntityCaseDetail() {
  const { id } = useParams<{
    id: string;
  }>();
  const navigate = useNavigate();
  const { getGrievanceById, updateStatus, addNote, setWorkerMessage } =
  useGrievance();
  const { entityName } = useAuth();
  const grievance = getGrievanceById(id || '');
  const [status, setStatus] = useState(grievance?.status || 'pending');
  const [isSaving, setIsSaving] = useState(false);
  const [noteText, setNoteText] = useState('');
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
        <p className="text-gray-500">Case not found</p>
      </div>);

  }
  // Ensure entity can only see their own cases
  if (grievance.routedEntity !== entityName) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <ShieldIcon size={48} className="text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500 text-lg font-medium">Access Denied</p>
          <p className="text-gray-400 text-sm">
            This case is not assigned to {entityName}
          </p>
        </div>
      </div>);

  }
  const category = categories.find((c) => c.id === grievance.category);
  const handleSave = () => {
    setIsSaving(true);
    updateStatus(grievance.id, status);
    setTimeout(() => setIsSaving(false), 500);
  };
  const handleAddNote = () => {
    if (!noteText.trim()) return;
    addNote(grievance.id, noteText.trim(), entityName || 'Entity');
    setNoteText('');
  };
  const handleSaveMessage = () => {
    setWorkerMessage(grievance.id, workerMsg);
    setMsgSaved(true);
    setTimeout(() => setMsgSaved(false), 2000);
  };
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleAddNote();
    }
  };
  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-12">
      <div className="max-w-5xl mx-auto">
        <button
          onClick={() => navigate('/entity/cases')}
          className="flex items-center text-gray-500 hover:text-[#3730A3] mb-6 transition-colors">
          
          <ArrowLeftIcon size={20} className="mr-2" />
          Back to My Cases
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
                    <ShieldIcon size={12} className="mr-1" /> Anonymous
                  </span>
                }
              </div>
              <div className="flex items-center text-gray-500 text-sm">
                <CalendarIcon size={16} className="mr-2" />
                {new Date(grievance.date).toLocaleString()}
              </div>
            </div>

            <div className="flex items-center gap-3">
              <select
                value={status}
                onChange={(e) =>
                setStatus(
                  e.target.value as 'pending' | 'in-progress' | 'resolved'
                )
                }
                className="px-4 py-2 rounded-lg border border-gray-300 focus:border-[#3730A3] focus:ring-[#3730A3] bg-white text-sm">
                
                <option value="pending">Pending</option>
                <option value="in-progress">In Progress</option>
                <option value="resolved">Resolved</option>
              </select>
              <button
                onClick={handleSave}
                disabled={isSaving}
                className="px-5 py-2 bg-[#3730A3] text-white rounded-lg font-bold shadow-sm hover:bg-[#3730A3]/90 flex items-center text-sm transition-colors">
                
                <SaveIcon size={16} className="mr-2" />
                {isSaving ? 'Saving...' : 'Save'}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-gray-100">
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
                    {grievance.category.
                    replace(/-/g, ' ').
                    replace(/\b\w/g, (c) => c.toUpperCase())}
                  </span>
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-2">
                  Language
                </label>
                <div className="flex items-center p-3 bg-white rounded-xl border border-gray-200 shadow-sm">
                  <div className="w-10 h-10 rounded-full bg-[#3730A3]/10 flex items-center justify-center mr-3 text-[#3730A3]">
                    <GlobeIcon size={20} />
                  </div>
                  <span className="font-bold text-gray-800 uppercase">
                    {grievance.language}
                  </span>
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-2">
                  Location
                </label>
                <div className="flex items-center p-3 bg-white rounded-xl border border-gray-200 shadow-sm">
                  <div className="w-10 h-10 rounded-full bg-crimson/10 flex items-center justify-center mr-3 text-crimson">
                    <MapPinIcon size={20} />
                  </div>
                  <span className="font-medium text-gray-700 text-sm">
                    {grievance.location || 'Not provided'}
                  </span>
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-2">
                  Contact
                </label>
                <div className="flex items-center p-3 bg-white rounded-xl border border-gray-200 shadow-sm">
                  <div className="w-10 h-10 rounded-full bg-purple/10 flex items-center justify-center mr-3 text-purple">
                    <PhoneIcon size={20} />
                  </div>
                  <span className="font-medium text-gray-700 text-sm">
                    {grievance.anonymous ?
                    <span className="italic text-gray-400">
                        Hidden (Anonymous)
                      </span> :

                    grievance.contact || 'Not provided'
                    }
                  </span>
                </div>
              </div>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-2 p-8 space-y-8">
              {/* Description */}
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                  <FileTextIcon size={20} className="mr-2 text-[#3730A3]" />
                  Description
                </h3>
                <div className="bg-gray-50 p-6 rounded-xl text-gray-700 leading-relaxed border border-gray-100">
                  {grievance.description}
                </div>
              </div>

              {/* Attachments */}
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
                  <MessageSquareIcon
                    size={20}
                    className="mr-2 text-[#3730A3]" />
                  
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
                  placeholder="e.g. We need additional documents. Please contact us at the number below."
                  rows={4}
                  className="w-full p-4 rounded-xl border border-gray-200 focus:border-[#3730A3] focus:outline-none resize-none text-sm text-gray-700" />
                
                <div className="flex justify-end mt-2">
                  <button
                    onClick={handleSaveMessage}
                    className={`px-5 py-2 rounded-lg font-bold text-sm flex items-center gap-2 transition-colors ${msgSaved ? 'bg-[#3730A3]/10 text-[#3730A3]' : 'bg-[#3730A3] text-white hover:bg-[#3730A3]/90'}`}>
                    
                    <SaveIcon size={15} />
                    {msgSaved ? 'Saved!' : 'Save Message'}
                  </button>
                </div>
              </div>

              {/* Internal Notes */}
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                  <StickyNoteIcon size={20} className="mr-2 text-[#3730A3]" />
                  Internal Notes
                  <span className="ml-2 px-2 py-0.5 bg-[#3730A3]/10 text-[#3730A3] text-xs font-bold rounded-full">
                    {(grievance.notes || []).length}
                  </span>
                </h3>

                {/* Add Note */}
                <div className="mb-6">
                  <div className="flex gap-3">
                    <div className="flex-1 relative">
                      <textarea
                        value={noteText}
                        onChange={(e) => setNoteText(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder="Add an internal note... (Enter to send)"
                        rows={2}
                        className="w-full p-4 rounded-xl border border-gray-200 focus:border-[#3730A3] focus:ring-[#3730A3] focus:outline-none resize-none text-sm" />
                      
                    </div>
                    <button
                      onClick={handleAddNote}
                      disabled={!noteText.trim()}
                      className="self-end px-4 py-3 bg-[#3730A3] text-white rounded-xl font-medium hover:bg-[#3730A3]/90 disabled:opacity-40 disabled:cursor-not-allowed transition-colors flex-shrink-0">
                      
                      <SendIcon size={18} />
                    </button>
                  </div>
                </div>

                {/* Notes List */}
                {(grievance.notes || []).length > 0 ?
                <div className="space-y-4">
                    {[...(grievance.notes || [])].
                  sort(
                    (a, b) =>
                    new Date(b.date).getTime() -
                    new Date(a.date).getTime()
                  ).
                  map((note) =>
                  <div
                    key={note.id}
                    className="bg-[#3730A3]/5 border border-[#3730A3]/10 rounded-xl p-4">
                    
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center text-sm font-medium text-[#3730A3]">
                              <UserIcon size={14} className="mr-1.5" />
                              {note.author}
                            </div>
                            <div className="flex items-center text-xs text-gray-400">
                              <ClockIcon size={12} className="mr-1" />
                              {new Date(note.date).toLocaleString()}
                            </div>
                          </div>
                          <p className="text-gray-700 text-sm leading-relaxed">
                            {note.text}
                          </p>
                        </div>
                  )}
                  </div> :

                <div className="text-center py-8 text-gray-400">
                    <StickyNoteIcon
                    size={32}
                    className="mx-auto mb-2 opacity-50" />
                  
                    <p className="text-sm">
                      No notes yet. Add the first one above.
                    </p>
                  </div>
                }
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>);

}