import React from 'react';
import { motion } from 'framer-motion';
import { useLocation, useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { ConfettiDots } from '../components/ConfettiDots';
import { CheckCircle, Home, Plus } from 'lucide-react';
export function SuccessScreen() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();
  const trackingId = location.state?.trackingId || 'HAQ-XXXXX';
  return (
    <div className="min-h-screen bg-warmWhite flex flex-col items-center justify-center p-6 relative overflow-hidden">
      <ConfettiDots />

      <motion.div
        initial={{
          scale: 0
        }}
        animate={{
          scale: 1
        }}
        transition={{
          type: 'spring',
          stiffness: 200,
          damping: 15
        }}
        className="z-10 mb-6">
        
        <CheckCircle size={80} className="text-teal" />
      </motion.div>

      <motion.h1
        initial={{
          opacity: 0,
          y: 20
        }}
        animate={{
          opacity: 1,
          y: 0
        }}
        transition={{
          delay: 0.3
        }}
        className="text-2xl font-bold text-teal text-center mb-6 z-10">
        
        {t('successMessage')}
      </motion.h1>

      <motion.div
        initial={{
          opacity: 0,
          y: 20
        }}
        animate={{
          opacity: 1,
          y: 0
        }}
        transition={{
          delay: 0.5
        }}
        className="w-full max-w-sm bg-marigold p-6 rounded-2xl shadow-lg text-center mb-4 z-10">
        
        <p className="text-white/90 text-xs mb-1 uppercase tracking-wider">
          {t('trackingId')}
        </p>
        <p className="text-3xl font-black text-white tracking-widest">
          {trackingId}
        </p>
      </motion.div>

      <motion.p
        initial={{
          opacity: 0
        }}
        animate={{
          opacity: 1
        }}
        transition={{
          delay: 0.7
        }}
        className="text-gray-600 text-center mb-10 max-w-xs z-10">
        
        {t('saveId')}
      </motion.p>

      <div className="flex flex-col w-full max-w-sm gap-4 z-10">
        <button
          onClick={() => navigate('/home')}
          className="w-full py-4 bg-teal text-white rounded-xl font-bold text-lg shadow-md flex items-center justify-center">
          
          <Home className="mr-2" /> {t('home')}
        </button>
        <button
          onClick={() => navigate('/submit')}
          className="w-full py-4 bg-white text-teal border-2 border-teal rounded-xl font-bold text-lg shadow-sm flex items-center justify-center">
          
          <Plus className="mr-2" /> {t('submitAnother')}
        </button>
      </div>
    </div>);

}