import React from 'react';

const ProfessionalTemplate = ({ data }) => {
  const { personalInfo = {}, summary = '', education = [], skills = [], projects = [], experience = [] } = data || {};

  return (
    <div className="bg-white text-gray-800 p-10 shadow-inner w-full min-h-[1050px] flex flex-col font-serif">
      {/* Centered Name and Contacts */}
      <div className="text-center pb-5 border-b border-gray-300 mb-6">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900 font-sans">
          {personalInfo.fullName || 'Your Name'}
        </h1>
        <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs text-gray-600 mt-2 font-sans">
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span>• {personalInfo.phone}</span>}
          {personalInfo.address && <span>• {personalInfo.address}</span>}
        </div>
        <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs text-primary-700 mt-1 font-sans font-medium">
          {personalInfo.linkedin && (
            <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="hover:underline">
              LinkedIn: {personalInfo.linkedin.replace(/https?:\/\/(www\.)?/, '')}
            </a>
          )}
          {personalInfo.github && (
            <a href={personalInfo.github} target="_blank" rel="noreferrer" className="hover:underline">
              GitHub: {personalInfo.github.replace(/https?:\/\/(www\.)?/, '')}
            </a>
          )}
        </div>
      </div>

      <div className="space-y-6 flex-grow">
        {/* Professional Summary */}
        {summary && (
          <div>
            <h3 className="text-xs font-bold text-gray-900 uppercase tracking-widest font-sans border-b-2 border-gray-800 pb-0.5 mb-2">
              Professional Summary
            </h3>
            <p className="text-xs text-gray-700 leading-relaxed text-justify">{summary}</p>
          </div>
        )}

        {/* Experience */}
        <div>
          <h3 className="text-xs font-bold text-gray-900 uppercase tracking-widest font-sans border-b-2 border-gray-800 pb-0.5 mb-3">
            Experience
          </h3>
          {experience.length > 0 && experience.some(exp => exp.company || exp.role) ? (
            <div className="space-y-4">
              {experience.map((exp, idx) => (
                <div key={idx} className="text-xs">
                  <div className="flex justify-between items-start">
                    <p className="font-bold text-gray-900 text-[13px]">{exp.role || 'Role'}</p>
                    <span className="text-[10px] text-gray-500 font-semibold font-sans">{exp.duration}</span>
                  </div>
                  <p className="italic text-gray-600 mb-1">{exp.company || 'Company'}</p>
                  {exp.responsibilities && (
                    <p className="text-gray-700 leading-relaxed text-[11px] whitespace-pre-line text-justify pl-1">
                      {exp.responsibilities}
                    </p>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs text-gray-400 italic">No experience listed</p>
          )}
        </div>

        {/* Projects */}
        <div>
          <h3 className="text-xs font-bold text-gray-900 uppercase tracking-widest font-sans border-b-2 border-gray-800 pb-0.5 mb-3">
            Projects
          </h3>
          {projects.length > 0 && projects.some(proj => proj.projectName) ? (
            <div className="space-y-4">
              {projects.map((proj, idx) => (
                <div key={idx} className="text-xs">
                  <div className="flex justify-between items-start">
                    <p className="font-bold text-gray-900 text-[13px]">{proj.projectName || 'Project Name'}</p>
                  </div>
                  {proj.technologiesUsed && (
                    <p className="text-[10px] text-gray-500 font-sans italic mt-0.5">
                      Technologies: {proj.technologiesUsed}
                    </p>
                  )}
                  {proj.description && (
                    <p className="text-gray-700 leading-relaxed text-[11px] mt-1 whitespace-pre-line text-justify pl-1">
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

        {/* Skills */}
        <div>
          <h3 className="text-xs font-bold text-gray-900 uppercase tracking-widest font-sans border-b-2 border-gray-800 pb-0.5 mb-2">
            Skills
          </h3>
          {skills.length > 0 ? (
            <p className="text-xs text-gray-700 leading-relaxed">
              <span className="font-bold font-sans">Core competencies:</span> {skills.join(', ')}
            </p>
          ) : (
            <p className="text-xs text-gray-400 italic">No skills listed</p>
          )}
        </div>

        {/* Education */}
        <div>
          <h3 className="text-xs font-bold text-gray-900 uppercase tracking-widest font-sans border-b-2 border-gray-800 pb-0.5 mb-3">
            Education
          </h3>
          {education.length > 0 ? (
            <div className="space-y-3">
              {education.map((edu, idx) => (
                <div key={idx} className="text-xs flex justify-between items-start">
                  <div>
                    <p className="font-bold text-gray-900">{edu.degree || 'Degree'}</p>
                    <p className="text-gray-600 italic">{edu.university || 'University'}</p>
                  </div>
                  <span className="text-[10px] text-gray-500 font-semibold font-sans">{edu.year || 'Year'}</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs text-gray-400 italic">No education listed</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfessionalTemplate;
