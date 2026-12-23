import React, { useState, createElement } from 'react';
import {
  X,
  Download,
  FileText,
  Eye,
  Music,
  ChevronLeft,
  ChevronRight,
  ZoomIn } from
'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import type { UploadedFile } from '../context/GrievanceContext';
interface AttachmentViewerProps {
  files: UploadedFile[];
}
function getFileCategory(
file: UploadedFile)
: 'image' | 'pdf' | 'audio' | 'video' | 'other' {
  const type = file.type || '';
  const name = file.name.toLowerCase();
  if (
  type.startsWith('image/') ||
  /\.(jpg|jpeg|png|gif|webp|bmp|svg)$/.test(name))

  return 'image';
  if (type === 'application/pdf' || name.endsWith('.pdf')) return 'pdf';
  if (type.startsWith('audio/') || /\.(mp3|wav|ogg|m4a|aac)$/.test(name))
  return 'audio';
  if (type.startsWith('video/') || /\.(mp4|mov|avi|webm)$/.test(name))
  return 'video';
  return 'other';
}
function handleDownload(file: UploadedFile) {
  if (!file.dataUrl) return;
  const a = document.createElement('a');
  a.href = file.dataUrl;
  a.download = file.name;
  a.click();
}
function handleOpenPdf(file: UploadedFile) {
  if (!file.dataUrl) return;
  // Convert base64 dataUrl to blob and open
  const byteString = atob(file.dataUrl.split(',')[1]);
  const mimeType = file.dataUrl.split(',')[0].split(':')[1].split(';')[0];
  const ab = new ArrayBuffer(byteString.length);
  const ia = new Uint8Array(ab);
  for (let i = 0; i < byteString.length; i++) ia[i] = byteString.charCodeAt(i);
  const blob = new Blob([ab], {
    type: mimeType
  });
  const url = URL.createObjectURL(blob);
  window.open(url, '_blank');
}
interface LightboxProps {
  files: UploadedFile[];
  initialIndex: number;
  onClose: () => void;
}
function Lightbox({ files, initialIndex, onClose }: LightboxProps) {
  const [index, setIndex] = useState(initialIndex);
  const file = files[index];
  return (
    <motion.div
      initial={{
        opacity: 0
      }}
      animate={{
        opacity: 1
      }}
      exit={{
        opacity: 0
      }}
      className="fixed inset-0 z-50 bg-black/90 flex flex-col items-center justify-center p-4"
      onClick={onClose}>
      
      {/* Header */}
      <div className="absolute top-0 left-0 right-0 flex items-center justify-between p-4 z-10">
        <span className="text-white/80 text-sm font-medium truncate max-w-xs">
          {file.name}
        </span>
        <div className="flex items-center gap-3">
          {file.dataUrl &&
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleDownload(file);
            }}
            className="p-2 bg-white/10 hover:bg-white/20 rounded-lg text-white transition-colors"
            title="Download">
            
              <Download size={18} />
            </button>
          }
          <button
            onClick={onClose}
            className="p-2 bg-white/10 hover:bg-white/20 rounded-lg text-white transition-colors">
            
            <X size={18} />
          </button>
        </div>
      </div>

      {/* Image */}
      <motion.img
        key={index}
        initial={{
          opacity: 0,
          scale: 0.95
        }}
        animate={{
          opacity: 1,
          scale: 1
        }}
        src={file.dataUrl}
        alt={file.name}
        className="max-w-full max-h-[80vh] object-contain rounded-lg shadow-2xl"
        onClick={(e) => e.stopPropagation()} />
      

      {/* Navigation */}
      {files.length > 1 &&
      <>
          <button
          onClick={(e) => {
            e.stopPropagation();
            setIndex((index - 1 + files.length) % files.length);
          }}
          className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors">
          
            <ChevronLeft size={24} />
          </button>
          <button
          onClick={(e) => {
            e.stopPropagation();
            setIndex((index + 1) % files.length);
          }}
          className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors">
          
            <ChevronRight size={24} />
          </button>
          <div className="absolute bottom-4 flex gap-1.5">
            {files.map((_, i) =>
          <button
            key={i}
            onClick={(e) => {
              e.stopPropagation();
              setIndex(i);
            }}
            className={`w-2 h-2 rounded-full transition-colors ${i === index ? 'bg-white' : 'bg-white/40'}`} />

          )}
          </div>
        </>
      }
    </motion.div>);

}
export function AttachmentViewer({ files }: AttachmentViewerProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  if (files.length === 0) return null;
  // Separate images (with data) for lightbox navigation
  const imageFiles = files.filter(
    (f) => getFileCategory(f) === 'image' && f.dataUrl
  );
  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {files.map((file, idx) => {
          const category = getFileCategory(file);
          const hasData = !!file.dataUrl;
          if (category === 'image') {
            return (
              <div
                key={idx}
                className="relative group rounded-xl overflow-hidden border border-gray-200 bg-gray-50">
                
                {hasData ?
                <>
                    <img
                    src={file.dataUrl}
                    alt={file.name}
                    className="w-full h-40 object-cover" />
                  
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100">
                      <button
                      onClick={() => {
                        const imgIdx = imageFiles.findIndex((f) => f === file);
                        setLightboxIndex(imgIdx >= 0 ? imgIdx : 0);
                      }}
                      className="p-2 bg-white/90 rounded-lg text-gray-800 shadow"
                      title="View">
                      
                        <ZoomIn size={18} />
                      </button>
                      <button
                      onClick={() => handleDownload(file)}
                      className="p-2 bg-white/90 rounded-lg text-gray-800 shadow"
                      title="Download">
                      
                        <Download size={18} />
                      </button>
                    </div>
                    <div className="px-3 py-2 bg-white border-t border-gray-100">
                      <p className="text-xs text-gray-500 truncate">
                        {file.name}
                      </p>
                    </div>
                  </> :

                <div className="flex items-center p-4 gap-3">
                    <div className="w-10 h-10 bg-gray-200 rounded-lg flex items-center justify-center flex-shrink-0">
                      <FileText size={20} className="text-gray-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-700 truncate">
                        {file.name}
                      </p>
                      <p className="text-xs text-gray-400 italic">
                        Preview not available
                      </p>
                    </div>
                  </div>
                }
              </div>);

          }
          if (category === 'pdf') {
            return (
              <div
                key={idx}
                className="flex items-center p-4 bg-gray-50 rounded-xl border border-gray-200 gap-3">
                
                <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <FileText size={20} className="text-red-500" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-700 truncate">
                    {file.name}
                  </p>
                  <p className="text-xs text-gray-400">PDF Document</p>
                </div>
                {hasData ?
                <div className="flex gap-2 flex-shrink-0">
                    <button
                    onClick={() => handleOpenPdf(file)}
                    className="p-2 bg-red-50 hover:bg-red-100 rounded-lg text-red-600 transition-colors"
                    title="View PDF">
                    
                      <Eye size={16} />
                    </button>
                    <button
                    onClick={() => handleDownload(file)}
                    className="p-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-gray-600 transition-colors"
                    title="Download">
                    
                      <Download size={16} />
                    </button>
                  </div> :

                <span className="text-xs text-gray-400 italic flex-shrink-0">
                    No preview
                  </span>
                }
              </div>);

          }
          if (category === 'audio') {
            return (
              <div
                key={idx}
                className="p-4 bg-gray-50 rounded-xl border border-gray-200">
                
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-purple/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Music size={20} className="text-purple" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-700 truncate">
                      {file.name}
                    </p>
                    <p className="text-xs text-gray-400">Audio Recording</p>
                  </div>
                  {hasData &&
                  <button
                    onClick={() => handleDownload(file)}
                    className="p-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-gray-600 transition-colors flex-shrink-0"
                    title="Download">
                    
                      <Download size={16} />
                    </button>
                  }
                </div>
                {hasData ?
                <audio controls src={file.dataUrl} className="w-full h-8" /> :

                <p className="text-xs text-gray-400 italic">
                    Preview not available
                  </p>
                }
              </div>);

          }
          // Generic file
          return (
            <div
              key={idx}
              className="flex items-center p-4 bg-gray-50 rounded-xl border border-gray-200 gap-3">
              
              <div className="w-10 h-10 bg-gray-200 rounded-lg flex items-center justify-center flex-shrink-0">
                <FileText size={20} className="text-gray-500" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-700 truncate">
                  {file.name}
                </p>
                <p className="text-xs text-gray-400">{file.type || 'File'}</p>
              </div>
              {hasData &&
              <button
                onClick={() => handleDownload(file)}
                className="p-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-gray-600 transition-colors flex-shrink-0"
                title="Download">
                
                  <Download size={16} />
                </button>
              }
            </div>);

        })}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null &&
        <Lightbox
          files={imageFiles}
          initialIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)} />

        }
      </AnimatePresence>
    </>);

}