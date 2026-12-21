import { TabsContent } from "@/components/ui/tabs/tabs";
import { InfoBlock } from "./info-block";
import { WORK } from "@/features/home/const/internship";
import { IT_RELATED_ACTIVITIES } from "@/features/home/const/university";

export const WorkTab = () => {
  return (
    <TabsContent
      value="work"
      className="p-3 border rounded-xl border-fuchsia-800/30"
    >
      <div className="w-full items-center gap-2 px-2 mb-2">
        <div className="text-white font-semibold">Internship</div>
        <div className="w-full h-0.25 bg-white mt-0.25"></div>
      </div>
      {WORK.map((work) => (
        <InfoBlock
          title={work.company}
          subtitle={work.role}
          logo={work.logo}
          time={work.time}
          className="mb-2"
          key={work.company + work.role}
        >
          {work.description && (
            <p className="whitespace-pre-line text-sm text-neutral-300 mb-1">
              {work.description}
            </p>
          )}
          {work?.bullets && work?.bullets?.length > 0 && (
            <ul className="list-disc list-inside text-sm text-neutral-400">
              {work?.bullets.map((bullet, index) => (
                <li key={index}>{bullet}</li>
              ))}
            </ul>
          )}
        </InfoBlock>
      ))}
      <div className="w-full items-center gap-2 px-2 mb-2">
        <div className="text-white font-semibold">University</div>
        <div className="w-full h-0.25 mt-0.25 bg-white"></div>
      </div>
      {IT_RELATED_ACTIVITIES.map((activity) => (
        <InfoBlock
          title={activity.event}
          subtitle={activity.role}
          logo={activity.logo}
          time={activity.time}
          className="mb-2"
          key={activity.event + activity.role}
        >
          {activity.description && (
            <p className="whitespace-pre-line text-sm text-neutral-300 mb-1">
              {activity.description}
            </p>
          )}
          {activity?.bullets && activity?.bullets?.length > 0 && (
            <ul className="list-disc list-inside text-sm text-neutral-400">
              {activity?.bullets.map((bullet, index) => (
                <li key={index}>{bullet}</li>
              ))}
            </ul>
          )}
        </InfoBlock>
      ))}
    </TabsContent>
  );
};
