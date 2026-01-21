import React from "react";
import { Resume } from "@shared/schema";
import { Mail, Phone, MapPin, Linkedin, Globe, ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";

interface ResumePreviewProps {
  data: Partial<Resume>;
  className?: string;
  forwardedRef?: React.Ref<HTMLDivElement>;
}

export const ResumePreview = ({ data, className, forwardedRef }: ResumePreviewProps) => {
  const { personalInfo, experience, education, skills, summary } = data;

  return (
    <div className={cn("overflow-hidden bg-white shadow-2xl rounded-sm print:shadow-none print:rounded-none", className)}>
      <div 
        ref={forwardedRef} 
        className="a4-paper p-12 flex flex-col h-full relative"
      >
        {/* Header */}
        <header className="border-b-2 border-slate-800 pb-6 mb-6">
          <h1 className="text-4xl font-bold uppercase tracking-widest text-slate-900 mb-2">
            {personalInfo?.fullName || "Your Name"}
          </h1>
          <div className="flex flex-wrap gap-4 text-sm text-slate-600 mt-3">
            {personalInfo?.email && (
              <div className="flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5" />
                <span>{personalInfo.email}</span>
              </div>
            )}
            {personalInfo?.phone && (
              <div className="flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5" />
                <span>{personalInfo.phone}</span>
              </div>
            )}
            {personalInfo?.location && (
              <div className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5" />
                <span>{personalInfo.location}</span>
              </div>
            )}
            {personalInfo?.linkedin && (
              <div className="flex items-center gap-1.5">
                <Linkedin className="w-3.5 h-3.5" />
                <span className="truncate max-w-[150px]">{personalInfo.linkedin}</span>
              </div>
            )}
            {personalInfo?.portfolio && (
              <div className="flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5" />
                <span className="truncate max-w-[150px]">{personalInfo.portfolio}</span>
              </div>
            )}
          </div>
        </header>

        {/* Content Grid */}
        <div className="flex gap-8 flex-1">
          {/* Main Column */}
          <div className="flex-1 space-y-6">
            {/* Summary */}
            {summary && (
              <section>
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-3 border-b border-slate-100 pb-1">
                  Professional Summary
                </h3>
                <p className="text-slate-700 leading-relaxed text-sm text-justify">
                  {summary}
                </p>
              </section>
            )}

            {/* Experience */}
            {experience && experience.length > 0 && (
              <section>
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-4 border-b border-slate-100 pb-1">
                  Experience
                </h3>
                <div className="space-y-5">
                  {experience.map((exp, i) => (
                    <div key={i} className="group">
                      <div className="flex justify-between items-baseline mb-1">
                        <h4 className="font-bold text-slate-900">{exp.position}</h4>
                        <span className="text-xs font-medium text-slate-500 whitespace-nowrap">
                          {exp.startDate} — {exp.endDate}
                        </span>
                      </div>
                      <div className="text-sm font-semibold text-indigo-600 mb-2">{exp.company}</div>
                      <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-wrap">
                        {exp.description}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Sidebar Column */}
          <div className="w-1/3 space-y-8">
            {/* Education */}
            {education && education.length > 0 && (
              <section>
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-4 border-b border-slate-100 pb-1">
                  Education
                </h3>
                <div className="space-y-4">
                  {education.map((edu, i) => (
                    <div key={i}>
                      <h4 className="font-bold text-slate-900 text-sm">{edu.school}</h4>
                      <div className="text-sm text-indigo-600 mb-1">{edu.degree}</div>
                      <div className="text-xs text-slate-500">{edu.graduationDate}</div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Skills */}
            {skills && skills.length > 0 && (
              <section>
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-4 border-b border-slate-100 pb-1">
                  Skills
                </h3>
                <div className="flex flex-wrap gap-2">
                  {skills.map((skill, i) => (
                    <span 
                      key={i} 
                      className="px-2 py-1 bg-slate-100 text-slate-700 text-xs font-medium rounded-md"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>
        
        {/* Footer decoration */}
        <div className="mt-auto pt-8 border-t border-slate-100 flex justify-between items-center text-[10px] text-slate-400">
          <span>Created with ResumeFlow AI</span>
          <span>{new Date().toLocaleDateString()}</span>
        </div>
      </div>
    </div>
  );
};
