import React, { Children } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { categories } from '../data/categories';
import { CategoryCard } from '../components/CategoryCard';
import { Globe, Search, ChevronRight } from 'lucide-react';
export function Home() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const container = {
    hidden: {
      opacity: 0
    },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };
  const item = {
    hidden: {
      opacity: 0,
      y: 20
    },
    show: {
      opacity: 1,
      y: 0
    }
  };
  return (
    <div className="min-h-screen bg-warmWhite pb-24 px-6 pt-12">
      <header className="mb-6 flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold text-teal mb-2">{t('welcome')}</h1>
          <p className="text-gray-600 text-lg">{t('reportProblem')}</p>
        </div>
        <button
          onClick={() => navigate('/language')}
          className="p-3 bg-teal/10 rounded-xl text-teal flex-shrink-0"
          aria-label={t('selectLanguage')}>
          
          <Globe size={24} />
        </button>
      </header>

      {/* Track Complaint - Quick Access */}
      <motion.button
        initial={{
          opacity: 0,
          y: 12
        }}
        animate={{
          opacity: 1,
          y: 0
        }}
        transition={{
          delay: 0.05
        }}
        onClick={() => navigate('/track')}
        className="w-full mb-6 bg-white border-2 border-teal/20 rounded-2xl p-4 flex items-center shadow-sm active:scale-[0.98] transition-transform">
        
        <div className="w-12 h-12 bg-marigold rounded-xl flex items-center justify-center flex-shrink-0">
          <Search size={24} className="text-white" />
        </div>
        <div className="ml-4 text-left flex-1">
          <p className="font-bold text-teal text-lg leading-tight">
            {t('trackComplaint')}
          </p>
          <p className="text-gray-500 text-sm mt-0.5">{t('enterTrackingId')}</p>
        </div>
        <ChevronRight size={22} className="text-teal/40 flex-shrink-0" />
      </motion.button>

      <p className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">
        {t('selectCategory')}
      </p>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-2 gap-4">
        
        {categories.map((cat) =>
        <motion.div key={cat.id} variants={item}>
            <CategoryCard
            name={t(cat.nameKey as any)}
            icon={cat.icon}
            color={cat.color}
            bgClass={cat.bgClass}
            onClick={() =>
            navigate('/submit', {
              state: {
                categoryId: cat.id
              }
            })
            } />
          
          </motion.div>
        )}
      </motion.div>
    </div>);

}