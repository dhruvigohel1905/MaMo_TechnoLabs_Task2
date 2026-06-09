import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { resumeAPI } from '../services/api';
import { useToast } from '../context/ToastContext';
import html2canvas from 'html2canvas-pro';
import { jsPDF } from 'jspdf';

// Templates
import ModernTemplate from '../templates/ModernTemplate';
import ProfessionalTemplate from '../templates/ProfessionalTemplate';
import CreativeTemplate from '../templates/CreativeTemplate';

const ResumePreview = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { showToast } = useToast();
  
  const [resumeData, setResumeData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [downloading, setDownloading] = useState(false);
  const printAreaRef = useRef();

  // Load resume data
  useEffect(() => {
    const fetchResume = async () => {
      try {
        const response = await resumeAPI.getById(id);
        setResumeData(response.data.data);
      } catch (error) {
        console.error('Fetch Preview Error:', error);
        showToast('Failed to load resume for preview.', 'error');
        navigate('/dashboard');
      } finally {
        setLoading(false);
      }
    };
    
    fetchResume();
  }, [id, navigate]);

  // Download PDF Handler
  const handleDownloadPDF = async () => {
    if (!printAreaRef.current) return;
    
    try {
      setDownloading(true);
      showToast('Preparing your PDF download...', 'info');

      // html2canvas capture configuration
      const element = printAreaRef.current;
      const canvas = await html2canvas(element, {
        scale: 2, // High resolution scaling
        useCORS: true, // Allow cross-origin resources
        logging: false,
        backgroundColor: '#ffffff',
      });

      const imgData = canvas.toDataURL('image/jpeg', 1.0);
      
      // Standard A4 dimensions in mm: 210 x 297
      const pdf = new jsPDF('p', 'mm', 'a4');
      const imgWidth = 210;
      const pageHeight = 295; // slightly less than 297 to avoid overflow pages
      
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      let heightLeft = imgHeight;
      let position = 0;

      // Add first page
      pdf.addImage(imgData, 'JPEG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      // Add sub pages if height exceeds standard A4
      while (heightLeft > 0) {
        position = heightLeft - imgHeight; // slide down
        pdf.addPage();
        pdf.addImage(imgData, 'JPEG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }

      const name = resumeData?.personalInfo?.fullName || 'resume';
      const filename = `${name.toLowerCase().replace(/\s+/g, '_')}_resume.pdf`;
      pdf.save(filename);
      
      showToast('PDF downloaded successfully!', 'success');
    } catch (error) {
      console.error('PDF Generation Error:', error);
      showToast('Failed to generate PDF file.', 'error');
    } finally {
      setDownloading(false);
    }
  };

  // Auto-download helper
  useEffect(() => {
    if (!loading && resumeData) {
      const searchParams = new URLSearchParams(location.search);
      if (searchParams.get('download') === 'true') {
        // Slight delay to ensure elements render fully before capture
        const timer = setTimeout(() => {
          handleDownloadPDF();
        }, 1000);
        return () => clearTimeout(timer);
      }
    }
  }, [loading, resumeData, location.search]);

  // Select layout
  const renderTemplate = () => {
    if (!resumeData) return null;
    switch (resumeData.selectedTemplate) {
      case 'professional':
        return <ProfessionalTemplate data={resumeData} />;
      case 'creative':
        return <CreativeTemplate data={resumeData} />;
      case 'modern':
      default:
        return <ModernTemplate data={resumeData} />;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0b0f19] text-[#f3f4f6]">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-primary-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-gray-400 font-semibold">Generating Preview Screen...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0b0f19] py-10 px-6">
      <div className="max-w-4xl mx-auto flex flex-col gap-6">
        {/* Navigation / Actions Bar */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-[#111827]/80 backdrop-blur-md border border-white/5 p-4 rounded-2xl">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate(`/resume/edit/${id}`)}
              className="flex items-center gap-1.5 py-2 px-4 rounded-lg text-xs font-bold bg-gray-800 hover:bg-gray-700 text-gray-200 hover:text-white transition-colors"
            >
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Back to Editor
            </button>
            <button
              onClick={() => navigate('/dashboard')}
              className="text-xs text-gray-400 hover:text-white transition-colors font-semibold"
            >
              Dashboard
            </button>
          </div>
          
          <button
            onClick={handleDownloadPDF}
            disabled={downloading}
            className="w-full md:w-auto flex items-center justify-center gap-2 py-2.5 px-6 rounded-lg text-sm font-bold bg-emerald-600 hover:bg-emerald-500 text-white shadow shadow-emerald-950/20 hover:scale-[1.01] active:scale-[0.99] transition-all disabled:opacity-50"
          >
            {downloading ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                Generating PDF...
              </>
            ) : (
              <>
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                Download Resume PDF
              </>
            )}
          </button>
        </div>

        {/* Paper Render container */}
        <div className="w-full flex justify-center overflow-x-auto rounded-2xl border border-white/5 shadow-2xl p-4 md:p-8 bg-gray-950/40">
          <div 
            ref={printAreaRef} 
            className="w-[800px] min-h-[1050px] shadow-2xl overflow-hidden rounded bg-white text-gray-800"
          >
            {renderTemplate()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResumePreview;
