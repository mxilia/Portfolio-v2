import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs/tabs";

import { cn } from "@/lib/utils";
import { EducationTab } from "./education-tab";
import { WorkTab } from "./work-tab";
import { ExtracurricularTab } from "./extracurricular-tab";

type ExperienceSectionProps = {
  className?: string;
};

export const ExperienceSection = ({ className }: ExperienceSectionProps) => {
  return (
    <div className={cn("w-full h-fit scroll-mt-20", className)} id="experience">
      <Tabs defaultValue="work" className="w-full text-neutral-200">
        <TabsList className="bg-fuchsia-800/30 inline-flex gap-1">
          <TabsTrigger
            value="work"
            className="hover:border-fuchsia-300/30 data-[state=active]:border-fuchsia-500 data-[state=active]:text-fuchsia-500 transition-all duration-200 text-fuchsia-600/40 data-[state=active]:bg-fuchsia-400/10"
          >
            Work
          </TabsTrigger>
          <TabsTrigger
            value="education"
            className="hover:border-fuchsia-300/30 data-[state=active]:border-fuchsia-500 data-[state=active]:text-fuchsia-500 transition-all duration-200 text-fuchsia-600/40 data-[state=active]:bg-fuchsia-400/10"
          >
            Education
          </TabsTrigger>
          <TabsTrigger
            value="extracurricular"
            className="hover:border-fuchsia-300/30 data-[state=active]:border-fuchsia-500 data-[state=active]:text-fuchsia-500 transition-all duration-200 text-fuchsia-600/40 data-[state=active]:bg-fuchsia-400/10"
          >
            Extracurricular
          </TabsTrigger>
        </TabsList>

        <EducationTab />
        <WorkTab />
        <ExtracurricularTab />
      </Tabs>
    </div>
  );
};
