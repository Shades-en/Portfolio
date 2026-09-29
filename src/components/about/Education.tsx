import React from 'react';
import { GraduationCap } from 'lucide-react';
import personalInfo from '@/data/personal-info.json';

const Education: React.FC = () => {
  return (
    <div className="mb-12">
      <div className="mx-auto w-full max-w-3xl rounded-2xl border border-accent/20 bg-accent/5 px-4 py-4 sm:px-6">
        <div className="flex flex-col items-center gap-2 text-center text-sm lg:flex-row lg:flex-wrap lg:justify-center lg:gap-x-4 lg:text-left">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-accent/10">
              <GraduationCap size={16} className="text-accent" />
            </div>
            <span className="font-semibold text-foreground">
              {personalInfo.education.degree}
            </span>
          </div>
          <span className="hidden text-muted-foreground lg:inline">•</span>
          <span className="text-muted-foreground">
            {personalInfo.education.institution}
          </span>
          <span className="hidden text-muted-foreground lg:inline">•</span>
          <span className="font-medium text-accent">
            CGPA {personalInfo.education.cgpa}
          </span>
          <span className="hidden text-muted-foreground lg:inline">•</span>
          <span className="text-muted-foreground">
            {personalInfo.education.duration}
          </span>
        </div>
      </div>
      <p className="mx-auto mt-4 max-w-3xl px-2 text-center text-sm leading-relaxed text-muted-foreground">
        Relevant coursework: {personalInfo.education.coursework.join(", ")}
      </p>
    </div>
  );
};

export default Education;
