import { cn } from "@/lib/utils";
import Image from "next/image";
import { Education } from "../../../const/education";

export const EducationBlock = ({
  className,
  children,
  education,
}: {
  className?: string;
  children?: React.ReactNode;
  education: Education;
}) => {
  return (
    <div
      className={cn(
        "inline-flex gap-3 w-full p-2 transition-colors duration-200 rounded-lg hover:bg-fuchsia-700/20",
        className,
      )}
    >
      <Image
        src={education.logo}
        height={48}
        width={48}
        className="rounded-full w-12 h-12 border-zinc-800 border"
        alt="education img"
      />
      <div className="w-full">
        <div className="w-full flex justify-between">
          <div>
            <div>{education.title}</div>
            <div className="text-sm text-neutral-300 mb-1">
              {education.subtitle}
            </div>
          </div>
          <div className="min-w-20 text-right text-sm [@media(min-width:391px)]:min-w-30 text-neutral-300">
            {education.time}
          </div>
        </div>
        {children}
      </div>
    </div>
  );
};
