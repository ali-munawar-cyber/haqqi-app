import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { Language } from '../data/translations';
const languages: {
  code: Language;
  native: string;
  english: string;
  color: string;
}[] = [
{
  code: 'ar',
  native: 'العربية',
  english: 'Arabic',
  color: '#1B6B3A'
},
{
  code: 'en',
  native: 'English',
  english: 'English',
  color: '#1A6B5C'
},
{
  code: 'hi',
  native: 'हिन्दी',
  english: 'Hindi',
  color: '#E8A317'
},
{
  code: 'bn',
  native: 'বাংলা',
  english: 'Bengali',
  color: '#A8201A'
},
{
  code: 'ur',
  native: 'اردو',
  english: 'Urdu',
  color: '#2D6A4F'
},
{
  code: 'ne',
  native: 'नेपाली',
  english: 'Nepali',
  color: '#DC143C'
},
{
  code: 'tl',
  native: 'Tagalog',
  english: 'Tagalog',
  color: '#D4762C'
},
{
  code: 'id',
  native: 'Bahasa',
  english: 'Indonesian',
  color: '#C41E3A'
},
{
  code: 'ml',
  native: 'മലയാളം',
  english: 'Malayalam',
  color: '#2E5090'
},
{
  code: 'si',
  native: 'සිංහල',
  english: 'Sinhala',
  color: '#8B4513'
},
{
  code: 'am',
  native: 'አማርኛ',
  english: 'Amharic',
  color: '#006B3F'
}];

export function LanguageSelect() {
  const { setLanguage } = useLanguage();
  const navigate = useNavigate();
  const handleSelect = (lang: Language) => {
    setLanguage(lang);
    navigate('/home');
  };
  return (
    <div className="min-h-screen bg-warmWhite p-6 flex flex-col items-center justify-center">
      <motion.div
        initial={{
          opacity: 0,
          y: -20
        }}
        animate={{
          opacity: 1,
          y: 0
        }}
        className="text-center mb-10">
        
        <h1 className="text-5xl font-bold text-teal mb-2">حقّي Haqqi</h1>
        <p className="text-gray-600 text-lg">
          Migrant Worker Grievance Reporting
        </p>
      </motion.div>

      <div className="grid grid-cols-2 gap-4 w-full max-w-md">
        {languages.map((lang, index) =>
        <motion.button
          key={lang.code}
          initial={{
            opacity: 0,
            scale: 0.9
          }}
          animate={{
            opacity: 1,
            scale: 1
          }}
          transition={{
            delay: index * 0.06
          }}
          whileTap={{
            scale: 0.95
          }}
          onClick={() => handleSelect(lang.code)}
          className={`
              p-6 rounded-2xl shadow-md flex flex-col items-center justify-center
              ${index === languages.length - 1 && languages.length % 2 !== 0 ? 'col-span-2' : ''}
            `}
          style={{
            backgroundColor: lang.color
          }}>
          
            <span className="text-3xl font-bold text-white mb-1">
              {lang.native}
            </span>
            <span className="text-white/80 text-sm">{lang.english}</span>
          </motion.button>
        )}
      </div>
    </div>);

}