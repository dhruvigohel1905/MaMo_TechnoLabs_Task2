import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { resumeAPI } from '../services/api';
import { useToast } from '../context/ToastContext';

const Dashboard = () => {
  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState('all'); // 'all', 'completed', 'drafts'
  const { showToast } = useToast();
  const navigate = useNavigate();

  const isResumeCompleted = (resume) => {
    const { personalInfo = {}, summary = '', skills = [], education = [], experience = [] } = resume;
    const hasName = personalInfo.fullName && personalInfo.fullName.trim() !== '' && personalInfo.fullName !== 'New Resume';
    const hasEmail = personalInfo.email && personalInfo.email.trim() !== '';
    const hasSummary = summary && summary.trim() !== '';
    const hasSkills = skills && skills.length > 0;
    const hasEducation = education && education.length > 0 && education.some(e => e.degree && e.degree.trim() !== '');
    const hasExperience = experience && experience.length > 0 && experience.some(e => e.company && e.company.trim() !== '');
    
    return hasName && hasEmail && hasSummary && hasSkills && (hasEducation || hasExperience);
  };

  const fetchResumes = async () => {
    try {
      const response = await resumeAPI.getAll();
      setResumes(response.data.data);
    } catch (error) {
      console.error('Fetch Resumes Error:', error);
      showToast(error.response?.data?.message || 'Failed to fetch resumes.', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchResumes();
  }, []);

  const handleCreate = async () => {
    try {
      setLoading(true);
      const defaultData = {
        personalInfo: {
          fullName: 'New Resume',
          email: '',
          phone: '',
          address: '',
          linkedin: '',
          github: '',
        },
        summary: '',
        education: [{ degree: '', university: '', year: '' }],
        skills: [],
        projects: [{ projectName: '', description: '', technologiesUsed: '' }],
        experience: [{ company: '', role: '', duration: '', responsibilities: '' }],
        selectedTemplate: 'modern',
      };
      
      const response = await resumeAPI.create(defaultData);
      const newResume = response.data.data;
      showToast('Resume initialized successfully!', 'success');
      navigate(`/resume/edit/${newResume._id}`);
    } catch (error) {
      console.error('Create Resume Error:', error);
      showToast(error.response?.data?.message || 'Failed to initialize resume.', 'error');
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this resume?')) return;

    try {
      await resumeAPI.delete(id);
      showToast('Resume deleted successfully', 'success');
      setResumes((prev) => prev.filter((r) => r._id !== id));
    } catch (error) {
      console.error('Delete Resume Error:', error);
      showToast('Failed to delete resume.', 'error');
    }
  };

  const filteredResumes = resumes.filter((resume) => {
    if (activeFilter === 'completed') return isResumeCompleted(resume);
    if (activeFilter === 'drafts') return !isResumeCompleted(resume);
    return true;
  });

  return (
    <div className="min-h-screen bg-[#0b0f19] px-6 py-10 md:px-12 text-[#f3f4f6]">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-10">
          <div>
            <h1 className="text-3xl font-extrabold text-white font-sans tracking-tight">Your Resumes</h1>
            <p className="text-gray-400 text-sm mt-1">Manage, edit, and export your professional resumes.</p>
          </div>
          <button
            onClick={handleCreate}
            disabled={loading}
            className="flex items-center gap-2 py-3 px-6 rounded-xl font-bold bg-gradient-to-r from-primary-600 to-indigo-600 hover:from-primary-500 hover:to-indigo-500 text-white shadow-lg shadow-primary-950/30 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
            </svg>
            Create Resume
          </button>
        </div>

        {/* Tab Filters */}
        <div className="flex border-b border-white/5 mb-8 overflow-x-auto whitespace-nowrap scrollbar-none">
          {['all', 'completed', 'drafts'].map((tab) => {
            let count = 0;
            if (tab === 'all') count = resumes.length;
            else if (tab === 'completed') count = resumes.filter(isResumeCompleted).length;
            else count = resumes.filter(r => !isResumeCompleted(r)).length;

            return (
              <button
                key={tab}
                onClick={() => setActiveFilter(tab)}
                className={`pb-4 px-6 font-bold text-xs uppercase tracking-wider border-b-2 transition-all relative ${
                  activeFilter === tab
                    ? 'border-primary-500 text-white bg-white/[0.01]'
                    : 'border-transparent text-gray-400 hover:text-white'
                }`}
              >
                {tab}
                <span className={`ml-1.5 px-2 py-0.5 text-[10px] rounded-full font-bold ${
                  activeFilter === tab
                    ? 'bg-primary-500/20 text-primary-400 border border-primary-500/30'
                    : 'bg-white/5 text-gray-400'
                }`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {loading && resumes.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 gap-4">
            <div className="w-12 h-12 border-4 border-primary-500 border-t-transparent rounded-full animate-spin"></div>
            <p className="text-gray-400 font-semibold">Loading Resumes...</p>
          </div>
        ) : resumes.length === 0 ? (
          <div className="text-center py-20 rounded-2xl border border-dashed border-white/10 bg-white/[0.01] p-8">
            <svg className="w-16 h-16 text-gray-600 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <h3 className="text-lg font-bold text-white mb-1">No resumes yet</h3>
            <p className="text-gray-400 text-sm max-w-sm mx-auto mb-6">
              Get started by creating your very first AI-guided professional resume.
            </p>
            <button
              onClick={handleCreate}
              className="py-2.5 px-5 rounded-lg text-sm font-semibold bg-primary-600 hover:bg-primary-500 text-white transition-colors"
            >
              Build Now
            </button>
          </div>
        ) : filteredResumes.length === 0 ? (
          <div className="text-center py-20 rounded-2xl border border-dashed border-white/10 bg-white/[0.01] p-8">
            <h3 className="text-lg font-bold text-white mb-1">No resumes in this filter</h3>
            <p className="text-gray-400 text-sm max-w-sm mx-auto">
              There are no resumes matching the "{activeFilter}" category.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredResumes.map((resume) => {
              const completed = isResumeCompleted(resume);
              return (
                <div
                  key={resume._id}
                  className="rounded-2xl glass-panel p-6 flex flex-col justify-between hover:border-primary-500/30 hover:shadow-2xl hover:shadow-primary-950/20 transition-all duration-300 border border-white/5 bg-white/[0.02]"
                >
                  <div>
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-lg font-extrabold text-white truncate max-w-[150px]">
                        {resume.personalInfo?.fullName || 'Untitled Resume'}
                      </h3>
                      <div className="flex flex-col items-end gap-1.5">
                        <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-primary-950/40 text-primary-400 border border-primary-500/20 capitalize font-bold">
                          {resume.selectedTemplate}
                        </span>
                        <span className={`text-[9px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider ${
                          completed
                            ? 'bg-emerald-950/40 text-emerald-400 border border-emerald-500/20'
                            : 'bg-amber-950/40 text-amber-400 border border-amber-500/20'
                        }`}>
                          {completed ? 'Completed' : 'Draft'}
                        </span>
                      </div>
                    </div>
                    <p className="text-xs text-gray-500 font-semibold mb-4">
                      Updated: {new Date(resume.updatedAt).toLocaleDateString()}
                    </p>
                    <p className="text-sm text-gray-400 line-clamp-2 min-h-[40px] mb-6">
                      {resume.summary || 'No summary generated yet. Click edit to generate one with AI.'}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-3 border-t border-white/5 pt-4">
                    <Link
                      to={`/resume/edit/${resume._id}`}
                      className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-bold bg-primary-600/10 hover:bg-primary-600 text-primary-400 hover:text-white border border-primary-500/20 hover:border-transparent transition-all"
                    >
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                      Edit
                    </Link>
                    <Link
                      to={`/resume/preview/${resume._id}`}
                      className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-bold bg-indigo-600/10 hover:bg-indigo-600 text-indigo-400 hover:text-white border border-indigo-500/20 hover:border-transparent transition-all"
                    >
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                      Preview
                    </Link>
                    <Link
                      to={`/resume/preview/${resume._id}?download=true`}
                      className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-bold bg-emerald-600/10 hover:bg-emerald-600 text-emerald-400 hover:text-white border border-emerald-500/20 hover:border-transparent transition-all"
                    >
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                      </svg>
                      PDF
                    </Link>
                    <button
                      onClick={() => handleDelete(resume._id)}
                      className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-bold bg-rose-600/10 hover:bg-rose-600 text-rose-400 hover:text-white border border-rose-500/20 hover:border-transparent transition-all"
                    >
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                      Delete
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
