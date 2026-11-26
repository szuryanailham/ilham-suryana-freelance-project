import { Icon } from "@iconify/react/dist/iconify.js";
import { Project } from "@/types/project";
import { CopyButton } from "./CopyButton";

interface ProjectDemoAccessProps {
  project: Project;
}

interface CredentialRowProps {
  label: string;
  value: string;
}

const CredentialRow = ({ label, value }: CredentialRowProps) => (
  <div className="flex items-center justify-between gap-3 px-4 py-3 rounded-md bg-primary/5 dark:bg-white/5">
    <div className="min-w-0">
      <p className="text-sm text-midnight_text/70 dark:text-white/40">{label}</p>
      <p className="text-base font-medium text-black dark:text-white break-all select-all">
        {value}
      </p>
    </div>
    <CopyButton value={value} label={label.toLowerCase()} />
  </div>
);

export const ProjectDemoAccess = ({ project }: ProjectDemoAccessProps) => {
  const { demoAccess } = project;

  if (!demoAccess) {
    return null;
  }

  return (
    <div className="pb-10">
      <h3 className="text-black text-2xl font-semibold mt-8 dark:text-white">
        Demo Access
      </h3>
      <div className="p-6 rounded-md border mt-6 border-border dark:border-dark_border flex flex-col gap-4">
        {demoAccess.note && (
          <p className="text-base font-medium text-midnight_text dark:text-white/50">
            {demoAccess.note}
          </p>
        )}
        <CredentialRow label="Email" value={demoAccess.email} />
        <CredentialRow label="Password" value={demoAccess.password} />
        <a
          href={demoAccess.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 self-start px-5 py-3 rounded-md bg-primary text-white font-medium hover:bg-primary/90 transition-all duration-300"
        >
          Open App
          <Icon icon="mdi:arrow-top-right" className="text-lg" />
        </a>
      </div>
    </div>
  );
};
