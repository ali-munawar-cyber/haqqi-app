import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { ChevronDown, ChevronUp, HelpCircle, Shield } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
export function Help() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const faqs = [
  {
    q: 'faq1Q',
    a: 'faq1A'
  },
  {
    q: 'faq2Q',
    a: 'faq2A'
  },
  {
    q: 'faq3Q',
    a: 'faq3A'
  }];

  return (
    <div className="min-h-screen bg-warmWhite pb-24 px-6 pt-12">
      <div className="flex items-center mb-8">
        <div className="bg-teal/10 p-3 rounded-full mr-4">
          <HelpCircle size={32} className="text-teal" />
        </div>
        <h1 className="text-3xl font-bold text-teal">{t('help')}</h1>
      </div>

      <div className="space-y-4">
        {faqs.map((faq, index) =>
        <div
          key={index}
          className="bg-white rounded-2xl shadow-sm overflow-hidden">
          
            <button
            onClick={() => setOpenIndex(openIndex === index ? null : index)}
            className="w-full p-6 flex items-center justify-between text-left">
            
              <span className="font-bold text-lg text-gray-800">
                {t(faq.q as any)}
              </span>
              {openIndex === index ?
            <ChevronUp className="text-teal flex-shrink-0 ml-4" /> :

            <ChevronDown className="text-gray-400 flex-shrink-0 ml-4" />
            }
            </button>
            <AnimatePresence>
              {openIndex === index &&
            <motion.div
              initial={{
                height: 0,
                opacity: 0
              }}
              animate={{
                height: 'auto',
                opacity: 1
              }}
              exit={{
                height: 0,
                opacity: 0
              }}
              className="overflow-hidden">
              
                  <div className="p-6 pt-0 text-gray-600 leading-relaxed border-t border-gray-100">
                    {t(faq.a as any)}
                  </div>
                </motion.div>
            }
            </AnimatePresence>
          </div>
        )}
      </div>

      <div className="mt-12 p-6 bg-marigold/10 rounded-2xl border border-marigold/20">
        <h3 className="font-bold text-marigold text-lg mb-2">
          Need more help?
        </h3>
        <p className="text-gray-700 mb-4">
          Call our support hotline for immediate assistance.
        </p>
        <a
          href="tel:1234567890"
          className="block w-full py-3 bg-marigold text-white text-center rounded-xl font-bold shadow-sm">
          
          Call Support
        </a>
      </div>

    </div>);

}