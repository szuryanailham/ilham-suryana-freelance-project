import { Icon } from "@iconify/react/dist/iconify.js";

interface ProjectListSectionProps {
  title: string;
  icon: string;
  items: string[];
}

// Shared layout for the bullet-list sections of a project detail page
// (Challenge, Technical Contribution, Results).
export const ProjectListSection = ({
  title,
  icon,
  items,
}: ProjectListSectionProps) => {
  if (items.length === 0) {
    return null;
  }

  return (
    <div className="pb-10">
      <h3 className="text-black text-2xl font-semibold mt-8 dark:text-white">
        {title}
      </h3>
      <div className="p-6 rounded-md border mt-6 border-border dark:border-dark_border flex flex-col gap-4">
        {items.map((item, index) => (
          <div key={index} className="flex items-start gap-3">
            <Icon
              icon={icon}
              className="text-primary text-xl mt-0.5 shrink-0"
            />
            <p className="text-base font-medium text-midnight_text dark:text-white/50">
              {item}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};
