import { cn } from "@/lib/utils";
import Image from "next/image";

export const InfoBlock = ({
  className,
  children,
  title,
  subtitle,
  logo,
  time,
}: {
  className?: string;
  children?: React.ReactNode;
  title: string;
  subtitle: string;
  logo?: string;
  time: string;
}) => {
  return (
    <div
      className={cn(
        "inline-flex gap-3 w-full p-2 transition-colors duration-200 rounded-lg hover:bg-fuchsia-700/20",
        className,
      )}
    >
      {logo ? (
        <Image
          src={logo}
          height={48}
          width={48}
          className="rounded-full w-12 h-12 border-zinc-800 border"
          alt="experience img"
        />
      ) : (
        <div className="rounded-full w-12 h-12 aspect-square border-zinc-800 border flex items-center justify-center">
          <span className="text-lg">?</span>
        </div>
      )}
      <div className="w-full">
        <div className="w-full flex justify-between">
          <div>
            <div>{title}</div>
            <div className="text-sm text-neutral-300 mb-1">{subtitle}</div>
          </div>
          <div className="min-w-20 text-right text-sm [@media(min-width:391px)]:min-w-30 text-neutral-300">
            {time}
          </div>
        </div>
        {children}
      </div>
    </div>
  );
};
