import { TabsContent } from "@/components/ui/tabs/tabs";
import { InfoBlock } from "./info-block";
import { EXTRACURRICULAR_ACTIVITIES } from "@/features/home/const/university";

export const ExtracurricularTab = () => {
  return (
    <TabsContent
      value="extracurricular"
      className="p-3 border rounded-xl border-fuchsia-800/30"
    >
      {EXTRACURRICULAR_ACTIVITIES.map((activity) => (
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
