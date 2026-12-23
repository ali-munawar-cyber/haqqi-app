import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { useGrievance, Grievance } from '../context/GrievanceContext';
import {
  Search,
  Clock,
  CheckCircle,
  AlertCircle,
  Building2,
  MessageSquare } from
'lucide-react';
import { categories } from '../data/categories';
export function TrackComplaint() {
  const { t } = useLanguage();
  const { getGrievance } = useGrievance();
  const [searchId, setSearchId] = useState('');
  const [result, setResult] = useState<Grievance | null | 'not-found'>(null);
  const handleSearch = () => {
    if (!searchId) return;
    const found = getGrievance(searchId);
    if (!found) {
      setResult('not-found');
      return;
    }
    setResult(found);
  };
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'text-marigold bg-marigold/10';
      case 'in-progress':
        return 'text-purple bg-purple/10';
      case 'resolved':
        return 'text-teal bg-teal/10';
      default:
        return 'text-gray-500 bg-gray-100';
    }
  };
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending':
        return Clock;
      case 'in-progress':
        return AlertCircle;
      case 'resolved':
        return CheckCircle;
      default:
        return Clock;
    }
  };
  return (
    <div className="min-h-screen bg-warmWhite pb-24 px-6 pt-12">
      <h1 className="text-3xl font-bold text-teal mb-8">
        {t('trackComplaint')}
      </h1>

      <div className="bg-white p-6 rounded-2xl shadow-sm mb-8 space-y-4">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={searchId}
            onChange={(e) => setSearchId(e.target.value.toUpperCase())}
            placeholder="HAQ-XXXXX"
            className="w-full pl-12 pr-4 py-4 rounded-xl border-2 border-gray-200 focus:border-teal focus:ring-0 text-lg uppercase tracking-widest" />
          
        </div>
        <button
          onClick={handleSearch}
          className="w-full py-4 bg-teal text-white rounded-xl font-bold text-lg shadow-md">
          
          {t('search')}
        </button>
      </div>

      <AnimatePresence mode="wait">
        {result === 'not-found' &&
        <motion.div
          initial={{
            opacity: 0,
            y: 10
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          exit={{
            opacity: 0
          }}
          className="text-center text-gray-500 py-8">
          
            <p className="text-lg">{t('notFound')}</p>
          </motion.div>
        }

        {result && typeof result === 'object' &&
        <motion.div
          initial={{
            opacity: 0,
            y: 20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          exit={{
            opacity: 0
          }}
          className="bg-white rounded-2xl shadow-md overflow-hidden">
          
            <div
            className={`p-4 flex items-center justify-between ${getStatusColor(result.status)}`}>
            
              <span className="font-bold uppercase tracking-wider">
                {t(
                result.status === 'in-progress' ?
                'inProgress' :
                result.status as any
              )}
              </span>
              {(() => {
              const Icon = getStatusIcon(result.status);
              return <Icon size={24} />;
            })()}
            </div>

            <div className="p-6 space-y-4">
              <div>
                <p className="text-sm text-gray-500 mb-1">{t('trackingId')}</p>
                <p className="font-bold text-xl">{result.trackingId}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">
                  {t('selectCategory')}
                </p>
                <div className="flex items-center">
                  {(() => {
                  const cat = categories.find((c) => c.id === result.category);
                  if (!cat) return null;
                  return (
                    <>
                        <div
                        className="w-3 h-3 rounded-full mr-2"
                        style={{
                          backgroundColor: cat.color
                        }} />
                      
                        <p className="font-medium">{t(cat.nameKey as any)}</p>
                      </>);

                })()}
                </div>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">{t('routedTo')}</p>
                <div className="flex items-center text-teal">
                  <Building2 size={16} className="mr-2" />
                  <p className="font-medium">{result.routedEntity}</p>
                </div>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">{t('date')}</p>
                <p>{new Date(result.date).toLocaleDateString()}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">
                  {t('describeIssue')}
                </p>
                <p className="text-gray-700">{result.description}</p>
              </div>

              {result.workerMessage &&
            <motion.div
              initial={{
                opacity: 0,
                y: 8
              }}
              animate={{
                opacity: 1,
                y: 0
              }}
              className="mt-2 rounded-2xl overflow-hidden border-2 border-teal/20">
              
                  <div className="bg-teal px-4 py-3 flex items-center gap-2">
                    <MessageSquare size={16} className="text-white" />
                    <span className="text-white text-sm font-bold uppercase tracking-wider">
                      Message from {result.routedEntity}
                    </span>
                  </div>
                  <div className="bg-teal/5 px-4 py-4">
                    <p className="text-gray-800 text-sm leading-relaxed whitespace-pre-wrap">
                      {result.workerMessage}
                    </p>
                  </div>
                </motion.div>
            }
            </div>
          </motion.div>
        }
      </AnimatePresence>
    </div>);

}