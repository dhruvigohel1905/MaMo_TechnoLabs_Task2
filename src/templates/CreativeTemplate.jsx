import React from 'react';

const CreativeTemplate = ({ data }) => {
  const { personalInfo = {}, summary = '', education = [], skills = [], projects = [], experience = [] } = data || {};

  return (
    <div className="bg-white text-gray-800 shadow-inner w-full min-h-[1050px] flex flex-col font-sans relative overflow-hidden">
      {/* Decorative top band */}
      <div className="h-4 bg-gradient-to-r from-primary-500 via-purple-500 to-indigo-500 w-full"></div>

      {/* Hero Nameplate Details */}
      <div className="bg-gray-50 px-10 py-8 border-b border-gray-150 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-4xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-primary-700 to-indigo-800 leading-none">
            {personalInfo.fullName || 'Your Name'}
          </h1>
          <p className="text-indigo-600 font-bold text-xs uppercase tracking-widest mt-2">
            {experience[0]?.role || 'Professional'}
          </p>
        </div>
        <div className="text-right text-xs text-gray-500 space-y-1">
          {personalInfo.email && <p className="font-semibold">{personalInfo.email}</p>}
          {personalInfo.phone && <p>{personalInfo.phone}</p>}
          {personalInfo.address && <p>{personalInfo.address}</p>}
          <div className="flex gap-3 justify-end mt-1 text-primary-600 font-medium">
            {personalInfo.linkedin && (
              <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="hover:underline">
                LinkedIn
              </a>
            )}
            {personalInfo.github && (
              <a href={personalInfo.github} target="_blank" rel="noreferrer" className="hover:underline">
                GitHub
              </a>
            )}
          </div>
        </div>
      </div>

      <div className="p-10 flex-grow grid grid-cols-12 gap-8">
        {/* Left Column (Main content) - Summary, Experience, Projects */}
        <div className="col-span-8 space-y-6">
          {/* Summary */}
          {summary && (
            <div>
              <h3 className="text-sm font-extrabold text-indigo-700 uppercase tracking-wider mb-2 flex items-center gap-2">
                <span className="w-1.5 h-4 bg-indigo-500 rounded-full inline-block"></span>
                About Me
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed text-justify font-medium">{summary}</p>
            </div>
          )}

          {/* Work Experience */}
          <div>
            <h3 className="text-sm font-extrabold text-indigo-700 uppercase tracking-wider mb-3 flex items-center gap-2">
              <span className="w-1.5 h-4 bg-indigo-500 rounded-full inline-block"></span>
              Work Experience
            </h3>
            {experience.length > 0 && experience.some(exp => exp.company || exp.role) ? (
              <div className="space-y-4">
                {experience.map((exp, idx) => (
                  <div key={idx} className="relative pl-4 border-l border-gray-200">
                    <div className="absolute left-[-4.5px] top-1.5 w-2.5 h-2.5 rounded-full bg-primary-500"></div>
                    <div className="flex justify-between items-baseline mb-1">
                      <h4 className="font-extrabold text-gray-900 text-xs">{exp.role || 'Role'}</h4>
                      <span className="text-[9px] px-2 py-0.5 rounded-full bg-gray-100 text-gray-500 font-semibold">
                        {exp.duration}
                      </span>
                    </div>
                    <p className="text-primary-600 text-[10px] font-bold mb-1.5">{exp.company || 'Company'}</p>
                    {exp.responsibilities && (
                      <p className="text-gray-600 leading-relaxed text-[10px] whitespace-pre-line">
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
            <h3 className="text-sm font-extrabold text-indigo-700 uppercase tracking-wider mb-3 flex items-center gap-2">
              <span className="w-1.5 h-4 bg-indigo-500 rounded-full inline-block"></span>
              Projects
            </h3>
            {projects.length > 0 && projects.some(proj => proj.projectName) ? (
              <div className="space-y-4">
                {projects.map((proj, idx) => (
                  <div key={idx} className="p-3 rounded-lg bg-gray-50 border border-gray-100">
                    <h4 className="font-extrabold text-gray-900 text-xs">{proj.projectName || 'Project Name'}</h4>
                    {proj.technologiesUsed && (
                      <span className="inline-block text-[9px] font-bold bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded mt-1">
                        {proj.technologiesUsed}
                      </span>
                    )}
                    {proj.description && (
                      <p className="text-gray-600 leading-relaxed text-[10px] mt-2 whitespace-pre-line">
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

        {/* Right Column (Sidebar) - Skills & Education */}
        <div className="col-span-4 space-y-6">
          {/* Skills */}
          <div>
            <h3 className="text-sm font-extrabold text-indigo-700 uppercase tracking-wider mb-3 flex items-center gap-2">
              <span className="w-1.5 h-4 bg-indigo-500 rounded-full inline-block"></span>
              Core Skills
            </h3>
            {skills.length > 0 ? (
              <div className="flex flex-wrap gap-1.5">
                {skills.map((skill, index) => (
                  <span
                    key={index}
                    className="text-[9px] font-bold px-2 py-1 rounded-full bg-gradient-to-tr from-primary-50 to-indigo-50 text-indigo-700 border border-indigo-100/50"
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
            <h3 className="text-sm font-extrabold text-indigo-700 uppercase tracking-wider mb-3 flex items-center gap-2">
              <span className="w-1.5 h-4 bg-indigo-500 rounded-full inline-block"></span>
              Education
            </h3>
            {education.length > 0 ? (
              <div className="space-y-3">
                {education.map((edu, idx) => (
                  <div key={idx} className="text-xs">
                    <p className="font-extrabold text-gray-800 leading-tight">{edu.degree || 'Degree'}</p>
                    <p className="text-gray-500 mt-0.5">{edu.university || 'University'}</p>
                    <p className="text-indigo-600 font-bold text-[9px] mt-0.5">{edu.year || 'Year'}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-gray-400 italic">No education listed</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreativeTemplate;
