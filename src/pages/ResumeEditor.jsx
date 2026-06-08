import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { resumeAPI, aiAPI } from '../services/api';
import { useToast } from '../context/ToastContext';

// Templates
import ModernTemplate from '../templates/ModernTemplate';
import ProfessionalTemplate from '../templates/ProfessionalTemplate';
import CreativeTemplate from '../templates/CreativeTemplate';

const ResumeEditor = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [activeTab, setActiveTab] = useState('personal');
  const [loading, setLoading] = useState(true);
  const [saveLoading, setSaveLoading] = useState(false);
  const [aiSummaryLoading, setAiSummaryLoading] = useState(false);
  const [aiSkillsLoading, setAiSkillsLoading] = useState(false);
  const [targetRole, setTargetRole] = useState('');
  const [suggestedSkills, setSuggestedSkills] = useState([]);
  const [showSkillsModal, setShowSkillsModal] = useState(false);

  // Resume Data State
  const [resumeData, setResumeData] = useState({
    personalInfo: {
      fullName: '',
      email: '',
      phone: '',
      address: '',
      linkedin: '',
      github: '',
    },
    summary: '',
    education: [],
    skills: [],
    projects: [],
    experience: [],
    selectedTemplate: 'modern',
  });

  const [skillInput, setSkillInput] = useState('');

  // Fetch Resume Data if ID is present
  useEffect(() => {
    const fetchResume = async () => {
      if (!id) {
        setLoading(false);
        return;
      }
      try {
        const response = await resumeAPI.getById(id);
        const data = response.data.data;
        // Make sure structural defaults exist
        setResumeData({
          personalInfo: data.personalInfo || { fullName: '', email: '', phone: '', address: '', linkedin: '', github: '' },
          summary: data.summary || '',
          education: data.education || [],
          skills: data.skills || [],
          projects: data.projects || [],
          experience: data.experience || [],
          selectedTemplate: data.selectedTemplate || 'modern',
        });
      } catch (error) {
        console.error('Fetch Resume Error:', error);
        showToast('Failed to load resume data', 'error');
        navigate('/dashboard');
      } finally {
        setLoading(false);
      }
    };

    fetchResume();
  }, [id, navigate]);

  // Handle Input Changes
  const handlePersonalInfoChange = (e) => {
    const { name, value } = e.target;
    setResumeData((prev) => ({
      ...prev,
      personalInfo: {
        ...prev.personalInfo,
        [name]: value,
      },
    }));
  };

  const handleSummaryChange = (e) => {
    const { value } = e.target;
    setResumeData((prev) => ({
      ...prev,
      summary: value,
    }));
  };

  // List Item handlers
  const handleListItemChange = (section, index, field, value) => {
    setResumeData((prev) => {
      const newList = [...prev[section]];
      newList[index] = { ...newList[index], [field]: value };
      return { ...prev, [section]: newList };
    });
  };

  const addListItem = (section, defaultValue) => {
    setResumeData((prev) => ({
      ...prev,
      [section]: [...prev[section], defaultValue],
    }));
  };

  const removeListItem = (section, index) => {
    setResumeData((prev) => ({
      ...prev,
      [section]: prev[section].filter((_, idx) => idx !== index),
    }));
  };

  // Skills handlers
  const handleAddSkill = (e) => {
    e.preventDefault();
    const clean = skillInput.trim();
    if (!clean) return;

    if (resumeData.skills.includes(clean)) {
      showToast('Skill already added', 'warning');
      return;
    }

    setResumeData((prev) => ({
      ...prev,
      skills: [...prev.skills, clean],
    }));
    setSkillInput('');
  };

  const handleRemoveSkill = (skillToRemove) => {
    setResumeData((prev) => ({
      ...prev,
      skills: prev.skills.filter((s) => s !== skillToRemove),
    }));
  };

  // AI Actions
  const handleGenerateSummary = async () => {
    if (resumeData.skills.length === 0 && resumeData.experience.length === 0 && resumeData.education.length === 0) {
      showToast('Please add some skills, experience, or education first to guide the AI summary.', 'warning');
      return;
    }

    try {
      setAiSummaryLoading(true);
      showToast('Generating summary with AI...', 'info');

      const response = await aiAPI.generateSummary({
        skills: resumeData.skills,
        experience: resumeData.experience,
        education: resumeData.education,
      });

      setResumeData((prev) => ({
        ...prev,
        summary: response.data.summary,
      }));
      showToast('Professional summary generated!', 'success');
    } catch (error) {
      console.error('Generate Summary Error:', error);
      showToast('Failed to generate summary with AI.', 'error');
    } finally {
      setAiSummaryLoading(false);
    }
  };

  const handleRequestSkills = async () => {
    if (!targetRole.trim()) {
      showToast('Please enter a target role', 'warning');
      return;
    }

    try {
      setAiSkillsLoading(true);
      showToast('Fetching suggested skills...', 'info');
      const response = await aiAPI.suggestSkills({ role: targetRole });
      setSuggestedSkills(response.data.skills);
      setShowSkillsModal(true);
      showToast('Suggested skills loaded!', 'success');
    } catch (error) {
      console.error('Suggest Skills Error:', error);
      showToast('Failed to fetch skill suggestions.', 'error');
    } finally {
      setAiSkillsLoading(false);
    }
  };

  const addSuggestedSkill = (skill) => {
    if (resumeData.skills.includes(skill)) {
      showToast('Skill already in your resume', 'info');
      return;
    }
    setResumeData((prev) => ({
      ...prev,
      skills: [...prev.skills, skill],
    }));
    showToast(`Added ${skill}`, 'success');
  };

  // Save Resume to Server
  const handleSave = async () => {
    if (!resumeData.personalInfo.fullName.trim()) {
      showToast('Full name is required to save the resume', 'warning');
      return;
    }

    try {
      setSaveLoading(true);
      if (id) {
        await resumeAPI.update(id, resumeData);
        showToast('Resume saved successfully!', 'success');
      } else {
        const response = await resumeAPI.create(resumeData);
        showToast('Resume created successfully!', 'success');
        navigate(`/resume/edit/${response.data.data._id}`);
      }
    } catch (error) {
      console.error('Save Resume Error:', error);
      showToast('Failed to save resume.', 'error');
    } finally {
      setSaveLoading(false);
    }
  };

  const handleTemplateChange = (e) => {
    const newTemplate = e.target.value;
    setResumeData((prev) => ({
      ...prev,
      selectedTemplate: newTemplate,
    }));
  };

  // Render Template Preview
  const renderTemplate = () => {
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
          <p className="text-gray-400 font-semibold">Loading Resume Data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0b0f19] flex flex-col">
      {/* Sub Header / Action Bar */}
      <div className="bg-[#111827]/80 backdrop-blur-md border-b border-white/5 py-4 px-6 md:px-12 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/dashboard')}
            className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-gray-800 transition-colors"
            title="Back to Dashboard"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
          </button>
          <div>
            <h1 className="text-xl font-bold text-white tracking-tight">
              {resumeData.personalInfo.fullName || 'New Resume'}
            </h1>
            <p className="text-xs text-gray-400 font-semibold">Editing Draft</p>
          </div>
        </div>

        <div className="flex items-center flex-wrap gap-4 w-full md:w-auto">
          {/* Template Selection */}
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-400 font-semibold">Template:</span>
            <select
              value={resumeData.selectedTemplate}
              onChange={handleTemplateChange}
              className="py-1.5 px-3 rounded-lg text-xs font-semibold glass-input outline-none cursor-pointer"
            >
              <option value="modern">Modern</option>
              <option value="professional">Professional</option>
              <option value="creative">Creative</option>
            </select>
          </div>

          <button
            onClick={handleSave}
            disabled={saveLoading}
            className="flex items-center gap-1.5 py-2 px-4 rounded-lg text-xs font-bold bg-primary-600 hover:bg-primary-500 text-white shadow shadow-primary-950/20 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50"
          >
            {saveLoading ? (
              <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            ) : (
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
              </svg>
            )}
            Save Draft
          </button>

          {id && (
            <button
              onClick={() => navigate(`/resume/preview/${id}`)}
              className="flex items-center gap-1.5 py-2 px-4 rounded-lg text-xs font-bold border border-indigo-500/30 text-indigo-400 hover:bg-indigo-500/10 transition-colors"
            >
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
              PDF Export / Preview
            </button>
          )}
        </div>
      </div>

      {/* Editor Split Layout */}
      <div className="flex-grow flex flex-col lg:flex-row overflow-hidden max-h-[calc(100vh-140px)]">
        {/* Left Form Editor Pane */}
        <div className="w-full lg:w-1/2 flex flex-col border-r border-white/5 bg-[#0b0f19] overflow-y-auto">
          {/* Tab Navigation */}
          <div className="flex border-b border-white/5 text-sm overflow-x-auto whitespace-nowrap scrollbar-none sticky top-0 bg-[#0b0f19] z-20">
            {['personal', 'summary', 'experience', 'projects', 'education', 'skills'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`py-4 px-6 font-bold text-xs uppercase tracking-wider border-b-2 transition-all ${
                  activeTab === tab
                    ? 'border-primary-500 text-white bg-white/[0.02]'
                    : 'border-transparent text-gray-400 hover:text-white hover:bg-white/[0.01]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Form Content */}
          <div className="p-6 md:p-8 flex-grow space-y-6">
            {/* Personal Details Form */}
            {activeTab === 'personal' && (
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-white font-sans">Personal Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-400 mb-1">Full Name</label>
                    <input
                      type="text"
                      name="fullName"
                      className="w-full px-3.5 py-2 rounded-lg text-sm glass-input font-medium"
                      placeholder="Jane Doe"
                      value={resumeData.personalInfo.fullName}
                      onChange={handlePersonalInfoChange}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-400 mb-1">Email</label>
                    <input
                      type="email"
                      name="email"
                      className="w-full px-3.5 py-2 rounded-lg text-sm glass-input font-medium"
                      placeholder="jane@example.com"
                      value={resumeData.personalInfo.email}
                      onChange={handlePersonalInfoChange}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-400 mb-1">Phone</label>
                    <input
                      type="text"
                      name="phone"
                      className="w-full px-3.5 py-2 rounded-lg text-sm glass-input font-medium"
                      placeholder="+1 (555) 123-4567"
                      value={resumeData.personalInfo.phone}
                      onChange={handlePersonalInfoChange}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-400 mb-1">Address</label>
                    <input
                      type="text"
                      name="address"
                      className="w-full px-3.5 py-2 rounded-lg text-sm glass-input font-medium"
                      placeholder="City, State"
                      value={resumeData.personalInfo.address}
                      onChange={handlePersonalInfoChange}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-400 mb-1">LinkedIn URL</label>
                    <input
                      type="text"
                      name="linkedin"
                      className="w-full px-3.5 py-2 rounded-lg text-sm glass-input font-medium"
                      placeholder="https://linkedin.com/in/janedoe"
                      value={resumeData.personalInfo.linkedin}
                      onChange={handlePersonalInfoChange}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-400 mb-1">GitHub URL</label>
                    <input
                      type="text"
                      name="github"
                      className="w-full px-3.5 py-2 rounded-lg text-sm glass-input font-medium"
                      placeholder="https://github.com/janedoe"
                      value={resumeData.personalInfo.github}
                      onChange={handlePersonalInfoChange}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Summary Form */}
            {activeTab === 'summary' && (
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-bold text-white font-sans">Professional Summary</h3>
                  <button
                    onClick={handleGenerateSummary}
                    disabled={aiSummaryLoading}
                    className="flex items-center gap-1.5 py-1.5 px-3 rounded-lg text-xs font-bold bg-primary-600 hover:bg-primary-500 text-white transition-colors disabled:opacity-50"
                  >
                    {aiSummaryLoading ? (
                      <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    ) : (
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                    )}
                    Generate with AI
                  </button>
                </div>
                <p className="text-xs text-gray-400">
                  Write a comprehensive summary of your profile. Clicking "Generate with AI" uses your skills, education, and experience fields to draft a professional summary.
                </p>
                <textarea
                  className="w-full min-h-[200px] p-3.5 rounded-lg text-sm glass-input font-medium leading-relaxed"
                  placeholder="Results-driven professional with a proven track record..."
                  value={resumeData.summary}
                  onChange={handleSummaryChange}
                />
              </div>
            )}

            {/* Work Experience Form */}
            {activeTab === 'experience' && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-bold text-white font-sans">Work Experience</h3>
                  <button
                    onClick={() => addListItem('experience', { company: '', role: '', duration: '', responsibilities: '' })}
                    className="flex items-center gap-1 py-1.5 px-3 rounded-lg text-xs font-bold bg-gray-800 hover:bg-gray-700 text-white border border-white/5 transition-colors"
                  >
                    Add Experience
                  </button>
                </div>

                {resumeData.experience.length === 0 ? (
                  <p className="text-sm text-gray-400 italic">No experience added. Click Add Experience above.</p>
                ) : (
                  <div className="space-y-6">
                    {resumeData.experience.map((exp, idx) => (
                      <div key={idx} className="p-4 rounded-xl border border-white/5 bg-white/[0.01] relative space-y-4">
                        <button
                          onClick={() => removeListItem('experience', idx)}
                          className="absolute top-4 right-4 text-gray-400 hover:text-rose-500 transition-colors"
                          title="Remove item"
                        >
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                        <h4 className="text-xs font-bold text-primary-400 uppercase tracking-widest">Job #{idx + 1}</h4>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <div>
                            <label className="block text-xs font-semibold text-gray-400 mb-1">Company</label>
                            <input
                              type="text"
                              className="w-full px-3 py-1.5 rounded-lg text-xs glass-input font-medium"
                              placeholder="Google Inc."
                              value={exp.company}
                              onChange={(e) => handleListItemChange('experience', idx, 'company', e.target.value)}
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-semibold text-gray-400 mb-1">Role / Job Title</label>
                            <input
                              type="text"
                              className="w-full px-3 py-1.5 rounded-lg text-xs glass-input font-medium"
                              placeholder="Software Engineer"
                              value={exp.role}
                              onChange={(e) => handleListItemChange('experience', idx, 'role', e.target.value)}
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-semibold text-gray-400 mb-1">Duration (e.g. 2021 - Present)</label>
                            <input
                              type="text"
                              className="w-full px-3 py-1.5 rounded-lg text-xs glass-input font-medium"
                              placeholder="Jan 2021 - Present"
                              value={exp.duration}
                              onChange={(e) => handleListItemChange('experience', idx, 'duration', e.target.value)}
                            />
                          </div>
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-gray-400 mb-1">Responsibilities (one per line or paragraph)</label>
                          <textarea
                            className="w-full min-h-[100px] p-3 rounded-lg text-xs glass-input font-medium leading-relaxed"
                            placeholder="- Built full stack features using Node and React&#10;- Optimized queries increasing speeds by 30%"
                            value={exp.responsibilities}
                            onChange={(e) => handleListItemChange('experience', idx, 'responsibilities', e.target.value)}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Projects Form */}
            {activeTab === 'projects' && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-bold text-white font-sans">Projects</h3>
                  <button
                    onClick={() => addListItem('projects', { projectName: '', description: '', technologiesUsed: '' })}
                    className="flex items-center gap-1 py-1.5 px-3 rounded-lg text-xs font-bold bg-gray-800 hover:bg-gray-700 text-white border border-white/5 transition-colors"
                  >
                    Add Project
                  </button>
                </div>

                {resumeData.projects.length === 0 ? (
                  <p className="text-sm text-gray-400 italic">No projects added. Click Add Project above.</p>
                ) : (
                  <div className="space-y-6">
                    {resumeData.projects.map((proj, idx) => (
                      <div key={idx} className="p-4 rounded-xl border border-white/5 bg-white/[0.01] relative space-y-4">
                        <button
                          onClick={() => removeListItem('projects', idx)}
                          className="absolute top-4 right-4 text-gray-400 hover:text-rose-500 transition-colors"
                          title="Remove item"
                        >
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                        <h4 className="text-xs font-bold text-primary-400 uppercase tracking-widest">Project #{idx + 1}</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-xs font-semibold text-gray-400 mb-1">Project Name</label>
                            <input
                              type="text"
                              className="w-full px-3 py-1.5 rounded-lg text-xs glass-input font-medium"
                              placeholder="AI Image Generator"
                              value={proj.projectName}
                              onChange={(e) => handleListItemChange('projects', idx, 'projectName', e.target.value)}
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-semibold text-gray-400 mb-1">Technologies Used (e.g. React, Node, Tailwind)</label>
                            <input
                              type="text"
                              className="w-full px-3 py-1.5 rounded-lg text-xs glass-input font-medium"
                              placeholder="React, Express, OpenAI API"
                              value={proj.technologiesUsed}
                              onChange={(e) => handleListItemChange('projects', idx, 'technologiesUsed', e.target.value)}
                            />
                          </div>
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-gray-400 mb-1">Description</label>
                          <textarea
                            className="w-full min-h-[80px] p-3 rounded-lg text-xs glass-input font-medium leading-relaxed"
                            placeholder="A full stack web app that outputs custom images based on text prompts."
                            value={proj.description}
                            onChange={(e) => handleListItemChange('projects', idx, 'description', e.target.value)}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Education Form */}
            {activeTab === 'education' && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-bold text-white font-sans">Education</h3>
                  <button
                    onClick={() => addListItem('education', { degree: '', university: '', year: '' })}
                    className="flex items-center gap-1 py-1.5 px-3 rounded-lg text-xs font-bold bg-gray-800 hover:bg-gray-700 text-white border border-white/5 transition-colors"
                  >
                    Add Education
                  </button>
                </div>

                {resumeData.education.length === 0 ? (
                  <p className="text-sm text-gray-400 italic">No education history added. Click Add Education above.</p>
                ) : (
                  <div className="space-y-6">
                    {resumeData.education.map((edu, idx) => (
                      <div key={idx} className="p-4 rounded-xl border border-white/5 bg-white/[0.01] relative space-y-4">
                        <button
                          onClick={() => removeListItem('education', idx)}
                          className="absolute top-4 right-4 text-gray-400 hover:text-rose-500 transition-colors"
                          title="Remove item"
                        >
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                        <h4 className="text-xs font-bold text-primary-400 uppercase tracking-widest">Education #{idx + 1}</h4>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <div>
                            <label className="block text-xs font-semibold text-gray-400 mb-1">Degree / Certification</label>
                            <input
                              type="text"
                              className="w-full px-3 py-1.5 rounded-lg text-xs glass-input font-medium"
                              placeholder="B.S. in Computer Science"
                              value={edu.degree}
                              onChange={(e) => handleListItemChange('education', idx, 'degree', e.target.value)}
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-semibold text-gray-400 mb-1">University / School</label>
                            <input
                              type="text"
                              className="w-full px-3 py-1.5 rounded-lg text-xs glass-input font-medium"
                              placeholder="Stanford University"
                              value={edu.university}
                              onChange={(e) => handleListItemChange('education', idx, 'university', e.target.value)}
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-semibold text-gray-400 mb-1">Year Graduated (e.g. 2020)</label>
                            <input
                              type="text"
                              className="w-full px-3 py-1.5 rounded-lg text-xs glass-input font-medium"
                              placeholder="2020"
                              value={edu.year}
                              onChange={(e) => handleListItemChange('education', idx, 'year', e.target.value)}
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Skills Form */}
            {activeTab === 'skills' && (
              <div className="space-y-6">
                <h3 className="text-lg font-bold text-white font-sans">Skills</h3>

                {/* AI Skill Suggestion Helper */}
                <div className="p-4 rounded-xl border border-primary-500/20 bg-primary-950/10 flex flex-col md:flex-row items-end gap-3">
                  <div className="flex-grow">
                    <label className="block text-xs font-bold text-primary-400 mb-1.5 uppercase tracking-wide">
                      AI Skill Recommender
                    </label>
                    <input
                      type="text"
                      className="w-full px-3 py-2 rounded-lg text-xs glass-input font-medium"
                      placeholder="e.g. Full Stack Developer, Frontend Developer"
                      value={targetRole}
                      onChange={(e) => setTargetRole(e.target.value)}
                    />
                  </div>
                  <button
                    onClick={handleRequestSkills}
                    disabled={aiSkillsLoading}
                    className="py-2 px-4 rounded-lg text-xs font-bold bg-primary-600 hover:bg-primary-500 text-white transition-colors flex items-center gap-1.5 disabled:opacity-50 whitespace-nowrap"
                  >
                    {aiSkillsLoading ? (
                      <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    ) : (
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                      </svg>
                    )}
                    Suggest Skills
                  </button>
                </div>

                {/* Add Skill input */}
                <form onSubmit={handleAddSkill} className="flex gap-2">
                  <input
                    type="text"
                    className="flex-grow px-4 py-2 rounded-lg text-sm glass-input font-medium"
                    placeholder="Enter a skill (e.g. React, Node.js)"
                    value={skillInput}
                    onChange={(e) => setSkillInput(e.target.value)}
                  />
                  <button
                    type="submit"
                    className="py-2 px-5 rounded-lg text-sm font-semibold bg-gray-800 hover:bg-gray-700 border border-white/5 text-white transition-colors"
                  >
                    Add
                  </button>
                </form>

                {/* Active Skills tags */}
                <div>
                  <label className="block text-xs font-semibold text-gray-400 mb-2">Resume Skillset</label>
                  {resumeData.skills.length === 0 ? (
                    <p className="text-sm text-gray-500 italic">No skills added yet.</p>
                  ) : (
                    <div className="flex flex-wrap gap-2">
                      {resumeData.skills.map((skill) => (
                        <span
                          key={skill}
                          className="flex items-center gap-1 text-xs font-bold bg-primary-950/50 border border-primary-500/20 text-primary-300 px-3 py-1 rounded-full"
                        >
                          {skill}
                          <button
                            type="button"
                            onClick={() => handleRemoveSkill(skill)}
                            className="text-gray-400 hover:text-rose-400 transition-colors ml-1"
                          >
                            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                          </button>
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Preview Pane */}
        <div className="hidden lg:block w-1/2 bg-[#1f2937]/25 overflow-y-auto p-8 border-l border-white/5">
          <div className="mb-4 flex justify-between items-center text-xs text-gray-400 font-semibold">
            <span>LIVE TEMPLATE PREVIEW</span>
            <span className="capitalize">{resumeData.selectedTemplate} Mode</span>
          </div>
          {/* Zoom/wrapper to simulate A4 preview */}
          <div className="w-full flex justify-center">
            <div className="w-full max-w-[800px] border border-white/5 rounded-lg overflow-hidden shadow-2xl origin-top transition-transform duration-300">
              {renderTemplate()}
            </div>
          </div>
        </div>
      </div>

      {/* Suggested Skills Modal/Panel */}
      {showSkillsModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4">
          <div className="w-full max-w-lg p-6 rounded-2xl glass-panel shadow-2xl border border-white/5 animate-in fade-in zoom-in-95 duration-200">
            <div className="flex justify-between items-center mb-4 border-b border-white/5 pb-3">
              <h3 className="text-base font-bold text-white">Suggested Skills for "{targetRole}"</h3>
              <button
                onClick={() => setShowSkillsModal(false)}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <p className="text-xs text-gray-400 mb-4">
              Click on any suggested skills to add them to your resume skill set.
            </p>
            <div className="flex flex-wrap gap-2 max-h-[200px] overflow-y-auto pr-1">
              {suggestedSkills.map((skill) => (
                <button
                  key={skill}
                  onClick={() => addSuggestedSkill(skill)}
                  className={`text-xs px-3 py-1.5 rounded-full font-bold border transition-all ${
                    resumeData.skills.includes(skill)
                      ? 'bg-emerald-950/40 border-emerald-500/30 text-emerald-400 cursor-not-allowed opacity-60'
                      : 'bg-primary-950/20 border-primary-500/20 text-primary-400 hover:bg-primary-600 hover:text-white'
                  }`}
                  disabled={resumeData.skills.includes(skill)}
                >
                  {skill} {resumeData.skills.includes(skill) ? '✓' : '+'}
                </button>
              ))}
            </div>
            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setShowSkillsModal(false)}
                className="py-2 px-5 rounded-lg text-xs font-bold bg-primary-600 hover:bg-primary-500 text-white transition-colors"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ResumeEditor;
