import { TabsContent } from "@/components/ui/tabs/tabs";
import { EDUCATIONS } from "@/features/home/const/education";
import { EducationBlock } from "./education-block";

export const EducationTab = () => {
  return (
    <TabsContent
      value="education"
      className="p-2 border inline-flex flex-col gap-5 rounded-xl border-fuchsia-800/30"
    >
      {EDUCATIONS.map((education) => (
        <EducationBlock
          education={education}
          key={education.title + education.subtitle}
          className="mb-2"
        ></EducationBlock>
      ))}
    </TabsContent>
  );
};
