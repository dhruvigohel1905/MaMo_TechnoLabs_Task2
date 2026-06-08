import React from 'react';

const ModernTemplate = ({ data }) => {
  const { personalInfo = {}, summary = '', education = [], skills = [], projects = [], experience = [] } = data || {};

  return (
    <div className="bg-white text-gray-800 p-8 shadow-inner w-full min-h-[1050px] flex flex-col font-sans">
      {/* Top Header */}
      <div className="border-b-2 border-primary-600 pb-4 mb-6">
        <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 leading-tight">
          {personalInfo.fullName || 'Your Name'}
        </h1>
        <p className="text-primary-700 font-semibold text-sm tracking-wide mt-1 uppercase">
          {experience[0]?.role || 'Professional'}
        </p>
      </div>

      <div className="flex flex-grow gap-8">
        {/* Left Sidebar - Contact & Skills */}
        <div className="w-1/3 border-r border-gray-200 pr-6 flex flex-col gap-6">
          {/* Contact details */}
          <div>
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Contact</h3>
            <ul className="space-y-2 text-xs text-gray-600">
              {personalInfo.email && (
                <li className="flex items-center gap-2">
                  <span className="font-semibold text-gray-800">Email:</span>
                  <span className="truncate">{personalInfo.email}</span>
                </li>
              )}
              {personalInfo.phone && (
                <li>
                  <span className="font-semibold text-gray-800">Phone:</span> {personalInfo.phone}
                </li>
              )}
              {personalInfo.address && (
                <li>
                  <span className="font-semibold text-gray-800">Address:</span> {personalInfo.address}
                </li>
              )}
              {personalInfo.linkedin && (
                <li className="truncate">
                  <span className="font-semibold text-gray-800">LinkedIn:</span>{' '}
                  <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="text-primary-600 hover:underline">
                    {personalInfo.linkedin.replace(/https?:\/\/(www\.)?/, '')}
                  </a>
                </li>
              )}
              {personalInfo.github && (
                <li className="truncate">
                  <span className="font-semibold text-gray-800">GitHub:</span>{' '}
                  <a href={personalInfo.github} target="_blank" rel="noreferrer" className="text-primary-600 hover:underline">
                    {personalInfo.github.replace(/https?:\/\/(www\.)?/, '')}
                  </a>
                </li>
              )}
            </ul>
          </div>

          {/* Skills */}
          <div>
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Skills</h3>
            {skills.length > 0 ? (
              <div className="flex flex-wrap gap-1.5">
                {skills.map((skill, index) => (
                  <span
                    key={index}
                    className="text-[10px] px-2 py-1 rounded bg-gray-100 text-gray-700 font-semibold border border-gray-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            ) : (
              <p className="text-xs text-gray-400 italic">No skills listed</p>
            )}
          </div>

          {/* Education */}
          <div>
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Education</h3>
            {education.length > 0 ? (
              <div className="space-y-3">
                {education.map((edu, idx) => (
                  <div key={idx} className="text-xs">
                    <p className="font-bold text-gray-800">{edu.degree || 'Degree'}</p>
                    <p className="text-gray-600">{edu.university || 'University'}</p>
                    <p className="text-gray-400 text-[10px] mt-0.5">{edu.year || 'Year'}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-gray-400 italic">No education listed</p>
            )}
          </div>
        </div>

        {/* Right Main Column - Summary, Experience, Projects */}
        <div className="w-2/3 flex flex-col gap-6">
          {/* Professional Summary */}
          {summary && (
            <div>
              <h3 className="text-xs font-bold text-primary-700 uppercase tracking-widest border-b border-gray-150 pb-1 mb-2">
                Summary
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed font-sans">{summary}</p>
            </div>
          )}

          {/* Experience */}
          <div>
            <h3 className="text-xs font-bold text-primary-700 uppercase tracking-widest border-b border-gray-150 pb-1 mb-3">
              Work Experience
            </h3>
            {experience.length > 0 && experience.some(exp => exp.company || exp.role) ? (
              <div className="space-y-4">
                {experience.map((exp, idx) => (
                  <div key={idx} className="text-xs">
                    <div className="flex justify-between items-start">
                      <p className="font-bold text-gray-900">{exp.role || 'Role'}</p>
                      <p className="text-[10px] text-gray-400 font-semibold">{exp.duration}</p>
                    </div>
                    <p className="text-primary-600 font-semibold text-[11px] mb-1">{exp.company || 'Company'}</p>
                    {exp.responsibilities && (
                      <p className="text-gray-600 leading-relaxed text-[11px] whitespace-pre-line">
                        {exp.responsibilities}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-gray-400 italic">No work experience listed</p>
            )}
          </div>

          {/* Projects */}
          <div>
            <h3 className="text-xs font-bold text-primary-700 uppercase tracking-widest border-b border-gray-150 pb-1 mb-3">
              Key Projects
            </h3>
            {projects.length > 0 && projects.some(proj => proj.projectName) ? (
              <div className="space-y-4">
                {projects.map((proj, idx) => (
                  <div key={idx} className="text-xs">
                    <p className="font-bold text-gray-900">{proj.projectName || 'Project Name'}</p>
                    {proj.technologiesUsed && (
                      <p className="text-primary-600 text-[10px] font-bold mt-0.5">
                        Technologies: {proj.technologiesUsed}
                      </p>
                    )}
                    {proj.description && (
                      <p className="text-gray-600 leading-relaxed text-[11px] mt-1 whitespace-pre-line">
                        {proj.description}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-gray-400 italic">No projects listed</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModernTemplate;
