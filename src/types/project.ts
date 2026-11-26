export type TechStackItem = {
  name: string;
  icon: string; // Iconify icon id, e.g. "logos:go"
};

export type ProjectLink = {
  label: string;
  href: string;
};

export type ProjectImage = {
  src: string;
  alt: string;
  caption?: string;
};

export type DemoAccess = {
  url: string;
  email: string;
  password: string;
  note?: string;
};

export type Project = {
  slug: string;
  title: string;
  role: string;
  duration: string;
  image: string;
  alt: string;
  info: string;
  Class: string;
  overview: string[];
  techStack: TechStackItem[];
  challenges: string[];
  contributions: string[];
  results: string[];
  gallery?: ProjectImage[];
  links?: ProjectLink[];
  demoAccess?: DemoAccess;
};
