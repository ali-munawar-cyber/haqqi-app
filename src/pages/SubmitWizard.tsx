import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useGrievance } from '../context/GrievanceContext';
import type { UploadedFile } from '../context/GrievanceContext';
import { categories } from '../data/categories';
import { CategoryCard } from '../components/CategoryCard';
import { ProgressDots } from '../components/ProgressDots';
import {
  ChevronLeft,
  ChevronRight,
  Check,
  MapPin,
  Phone,
  FileText,
  Shield,
  EyeOff,
  Paperclip,
  Upload } from
'lucide-react';
export function SubmitWizard() {
  const { t, language } = useLanguage();
  const { submitGrievance } = useGrievance();
  const navigate = useNavigate();
  const location = useLocation();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    category: '',
    description: '',
    location: '',
    contact: '',
    anonymous: false,
    uploadedFiles: [] as UploadedFile[]
  });
  useEffect(() => {
    if (location.state?.categoryId) {
      setFormData((prev) => ({
        ...prev,
        category: location.state.categoryId
      }));
      setStep(2);
    }
  }, [location.state]);
  const handleNext = () => {
    if (step < 7) setStep(step + 1);else
    handleSubmit();
  };
  const handleBack = () => {
    if (step > 1) setStep(step - 1);else
    navigate('/');
  };
  const handleSubmit = () => {
    const result = submitGrievance({
      category: formData.category,
      description: formData.description,
      location: formData.location,
      contact: formData.anonymous ? '' : formData.contact,
      language: language || 'en',
      anonymous: formData.anonymous,
      uploadedFiles: formData.uploadedFiles
    });
    navigate('/success', {
      state: {
        trackingId: result.trackingId
      }
    });
  };
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;
    const files = Array.from(e.target.files);
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = (ev) => {
        const dataUrl = ev.target?.result as string;
        setFormData((prev) => ({
          ...prev,
          uploadedFiles: [
          ...prev.uploadedFiles,
          {
            name: file.name,
            type: file.type,
            dataUrl
          }]

        }));
      };
      reader.readAsDataURL(file);
    });
  };
  const selectedCategory = categories.find((c) => c.id === formData.category);
  return (
    <div className="min-h-screen bg-warmWhite pb-24 px-6 pt-8 flex flex-col">
      <div className="flex-none">
        <button
          onClick={handleBack}
          className="mb-6 text-teal font-medium flex items-center">
          
          <ChevronLeft className="mr-1" /> {t('back')}
        </button>
        <ProgressDots totalSteps={7} currentStep={step} />
      </div>

      <div className="flex-1 relative overflow-hidden">
        <AnimatePresence mode="wait">
          {step === 1 &&
          <motion.div
            key="step1"
            initial={{
              x: 50,
              opacity: 0
            }}
            animate={{
              x: 0,
              opacity: 1
            }}
            exit={{
              x: -50,
              opacity: 0
            }}
            className="h-full">
            
              <h2 className="text-2xl font-bold text-teal mb-6 text-center">
                {t('selectCategory')}
              </h2>
              <div className="grid grid-cols-2 gap-4 max-h-[60vh] overflow-y-auto pb-4">
                {categories.map((cat) =>
              <CategoryCard
                key={cat.id}
                name={t(cat.nameKey as any)}
                icon={cat.icon}
                color={cat.color}
                bgClass={cat.bgClass}
                selected={formData.category === cat.id}
                onClick={() =>
                setFormData({
                  ...formData,
                  category: cat.id
                })
                } />

              )}
              </div>
            </motion.div>
          }

          {step === 2 &&
          <motion.div
            key="step2"
            initial={{
              x: 50,
              opacity: 0
            }}
            animate={{
              x: 0,
              opacity: 1
            }}
            exit={{
              x: -50,
              opacity: 0
            }}
            className="flex flex-col items-center">
            
              <div className="w-20 h-20 bg-marigold rounded-full flex items-center justify-center mb-6">
                <FileText size={40} className="text-white" />
              </div>
              <h2 className="text-2xl font-bold text-teal mb-4 text-center">
                {t('describeIssue')}
              </h2>
              <textarea
              className="w-full h-48 p-4 rounded-xl border-2 border-gray-200 focus:border-marigold focus:ring-0 text-lg resize-none"
              placeholder={t('describePlaceholder')}
              value={formData.description}
              onChange={(e) =>
              setFormData({
                ...formData,
                description: e.target.value
              })
              } />
            
            </motion.div>
          }

          {step === 3 &&
          <motion.div
            key="step3"
            initial={{
              x: 50,
              opacity: 0
            }}
            animate={{
              x: 0,
              opacity: 1
            }}
            exit={{
              x: -50,
              opacity: 0
            }}
            className="flex flex-col items-center">
            
              <div className="w-20 h-20 bg-crimson rounded-full flex items-center justify-center mb-6">
                <MapPin size={40} className="text-white" />
              </div>
              <h2 className="text-2xl font-bold text-teal mb-4 text-center">
                {t('location')}
              </h2>
              <input
              type="text"
              className="w-full p-4 rounded-xl border-2 border-gray-200 focus:border-crimson focus:ring-0 text-lg"
              placeholder={t('locationPlaceholder')}
              value={formData.location}
              onChange={(e) =>
              setFormData({
                ...formData,
                location: e.target.value
              })
              } />
            
            </motion.div>
          }

          {step === 4 &&
          <motion.div
            key="step4"
            initial={{
              x: 50,
              opacity: 0
            }}
            animate={{
              x: 0,
              opacity: 1
            }}
            exit={{
              x: -50,
              opacity: 0
            }}
            className="flex flex-col items-center">
            
              <div className="w-20 h-20 bg-purple rounded-full flex items-center justify-center mb-6">
                <Phone size={40} className="text-white" />
              </div>
              <h2 className="text-2xl font-bold text-teal mb-4 text-center">
                {t('contactInfo')}
              </h2>
              <input
              type="tel"
              className="w-full p-4 rounded-xl border-2 border-gray-200 focus:border-purple focus:ring-0 text-lg"
              placeholder={t('phonePlaceholder')}
              value={formData.contact}
              onChange={(e) =>
              setFormData({
                ...formData,
                contact: e.target.value
              })
              } />
            
            </motion.div>
          }

          {step === 5 &&
          <motion.div
            key="step5"
            initial={{
              x: 50,
              opacity: 0
            }}
            animate={{
              x: 0,
              opacity: 1
            }}
            exit={{
              x: -50,
              opacity: 0
            }}
            className="flex flex-col items-center">
            
              <div
              className={`w-20 h-20 rounded-full flex items-center justify-center mb-6 transition-colors ${formData.anonymous ? 'bg-gray-800' : 'bg-gray-200'}`}>
              
                <EyeOff
                size={40}
                className={
                formData.anonymous ? 'text-white' : 'text-gray-500'
                } />
              
              </div>
              <h2 className="text-2xl font-bold text-teal mb-4 text-center">
                {t('submitAnonymously')}
              </h2>

              <button
              onClick={() =>
              setFormData({
                ...formData,
                anonymous: !formData.anonymous
              })
              }
              className={`
                  w-full p-6 rounded-2xl border-2 transition-all duration-300 flex items-center justify-between
                  ${formData.anonymous ? 'border-gray-800 bg-gray-800 text-white' : 'border-gray-200 bg-white text-gray-800'}
                `}>
              
                <span className="text-xl font-bold">
                  {formData.anonymous ? t('anonymous') : t('nonAnonymous')}
                </span>
                <div
                className={`w-12 h-7 rounded-full p-1 transition-colors ${formData.anonymous ? 'bg-white' : 'bg-gray-300'}`}>
                
                  <div
                  className={`w-5 h-5 rounded-full shadow-sm transition-transform ${formData.anonymous ? 'translate-x-5 bg-gray-800' : 'bg-white'}`} />
                
                </div>
              </button>

              {formData.anonymous &&
            <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-xl flex items-start">
                  <Shield
                className="text-yellow-600 mr-3 flex-shrink-0 mt-1"
                size={20} />
              
                  <p className="text-sm text-yellow-800">
                    {t('anonymousHint')}
                  </p>
                </div>
            }
            </motion.div>
          }

          {step === 6 &&
          <motion.div
            key="step6"
            initial={{
              x: 50,
              opacity: 0
            }}
            animate={{
              x: 0,
              opacity: 1
            }}
            exit={{
              x: -50,
              opacity: 0
            }}
            className="flex flex-col items-center">
            
              <div className="w-20 h-20 bg-sage rounded-full flex items-center justify-center mb-6">
                <Paperclip size={40} className="text-white" />
              </div>
              <h2 className="text-2xl font-bold text-teal mb-4 text-center">
                {t('uploadFiles')}
              </h2>

              <label className="w-full p-8 border-2 border-dashed border-sage/50 rounded-2xl flex flex-col items-center justify-center bg-sage/5 cursor-pointer hover:bg-sage/10 transition-colors">
                <Upload size={32} className="text-sage mb-2" />
                <span className="text-sage font-medium">{t('uploadHint')}</span>
                <input
                type="file"
                multiple
                className="hidden"
                onChange={handleFileUpload}
                accept="image/*,.pdf" />
              
              </label>

              {formData.uploadedFiles.length > 0 &&
            <div className="w-full mt-6 space-y-2">
                  <h3 className="font-bold text-gray-700 text-sm uppercase">
                    {t('filesUploaded')}
                  </h3>
                  {formData.uploadedFiles.map((file, idx) =>
              <div
                key={idx}
                className="flex items-center p-3 bg-white rounded-xl shadow-sm border border-gray-100">
                
                      {file.type.startsWith('image/') && file.dataUrl ?
                <img
                  src={file.dataUrl}
                  alt={file.name}
                  className="w-8 h-8 rounded object-cover mr-2 flex-shrink-0" /> :


                <FileText
                  size={16}
                  className="text-sage mr-2 flex-shrink-0" />

                }
                      <span className="text-sm text-gray-600 truncate">
                        {file.name}
                      </span>
                    </div>
              )}
                </div>
            }
            </motion.div>
          }

          {step === 7 &&
          <motion.div
            key="step7"
            initial={{
              x: 50,
              opacity: 0
            }}
            animate={{
              x: 0,
              opacity: 1
            }}
            exit={{
              x: -50,
              opacity: 0
            }}
            className="flex flex-col">
            
              <h2 className="text-2xl font-bold text-teal mb-6 text-center">
                {t('reviewSubmit')}
              </h2>

              <div className="bg-white p-6 rounded-2xl shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div
                    className="w-10 h-10 rounded-full flex items-center justify-center mr-3"
                    style={{
                      backgroundColor: selectedCategory?.color
                    }}>
                    
                      {selectedCategory &&
                    <selectedCategory.icon
                      size={20}
                      className="text-white" />

                    }
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">
                        {t('selectCategory')}
                      </p>
                      <p className="font-bold text-teal">
                        {selectedCategory ?
                      t(selectedCategory.nameKey as any) :
                      ''}
                      </p>
                    </div>
                  </div>
                  {formData.anonymous &&
                <div
                  className="bg-gray-100 p-2 rounded-lg"
                  title={t('anonymous')}>
                  
                      <EyeOff size={20} className="text-gray-600" />
                    </div>
                }
                </div>

                <div className="border-t border-gray-100 pt-3">
                  <p className="text-sm text-gray-500 mb-1">
                    {t('describeIssue')}
                  </p>
                  <p className="text-gray-800">{formData.description}</p>
                </div>

                <div className="border-t border-gray-100 pt-3">
                  <p className="text-sm text-gray-500 mb-1">{t('location')}</p>
                  <p className="text-gray-800">{formData.location}</p>
                </div>

                {!formData.anonymous && formData.contact &&
              <div className="border-t border-gray-100 pt-3">
                    <p className="text-sm text-gray-500 mb-1">
                      {t('contactInfo')}
                    </p>
                    <p className="text-gray-800">{formData.contact}</p>
                  </div>
              }

                {formData.uploadedFiles.length > 0 &&
              <div className="border-t border-gray-100 pt-3">
                    <p className="text-sm text-gray-500 mb-1">
                      {t('filesUploaded')}
                    </p>
                    <p className="text-gray-800">
                      {formData.uploadedFiles.length} files
                    </p>
                  </div>
              }
              </div>
            </motion.div>
          }
        </AnimatePresence>
      </div>

      <div className="flex-none mt-6">
        <button
          onClick={handleNext}
          disabled={step === 1 && !formData.category}
          className={`
            w-full py-4 rounded-xl text-white font-bold text-lg shadow-lg flex items-center justify-center
            ${step === 1 && !formData.category ? 'bg-gray-300 cursor-not-allowed' : 'bg-teal hover:bg-teal/90'}
          `}>
          
          {step === 7 ?
          <>
              <Check className="mr-2" /> {t('submitGrievance')}
            </> :

          <>
              {t('next')} <ChevronRight className="ml-2" />
            </>
          }
        </button>
      </div>
    </div>);

}