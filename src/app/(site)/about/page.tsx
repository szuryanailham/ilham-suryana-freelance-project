
import React from "react";
import HeroSub from "@/components/SharedComponent/HeroSub";
import { Metadata } from "next";
import Counter from "@/components/Home/Counter";
import Progresswork from "@/components/Home/WorkProgress";
export const metadata: Metadata = {
    title: "About | Ilham Suryana",
};

const experience = [
  {
    role: "Backend Developer at PT Sejutacita Anak Muda Indonesia",
    dates: "Feb 2026 – Nov 2026",
    description: "Owned the Task Management and Employee Exit Interview modules from requirements to release for a multi-tenant HR platform serving more than 50 client companies. Developed and maintained five Go microservices and worked with Product, Frontend, and QA on delivery.",
  },
  {
    role: "Founder & Software Engineer at Artoku",
    description: "Built and deployed a personal finance assistant with Java 21, Spring Boot, PostgreSQL, and Next.js. The app lets users record transactions, track savings, and review spending. I deployed it with Docker Compose on a Linux VPS.",
  },
  {
    role: "Fullstack Developer at CV Cahaya Waskitha Yogyakarta",
    description: "Built and maintained responsive websites, landing pages, and content management systems using WordPress, Laravel, and Next.js. Helped clients learn to manage their content.",
  },
  {
    role: "Fullstack Developer at Ruang Edit",
    description: "Worked with the founder to translate requirements into a learning management system for editing classes, using Next.js and Tailwind CSS on the frontend and Laravel on the backend.",
  },
  {
    role: "Backend Developer Intern at PT Wesclic Neoteach Indonesia",
    dates: "Oct 2024 – Jan 2025",
    description: "Developed features for SUMU Dashboard and Zendo using Laravel and Express.js and worked with project managers and QA to resolve production issues.",
  },
];

const page = () => {
  const breadcrumbLinks = [
    { href: "/", text: "Home" },
    { href: "/about", text: "About" },
  ];
  return (
    <>
      <HeroSub
        title="About Me"
        description="Software developer based in Yogyakarta with 3 years of backend and full-stack experience. I build web applications, REST APIs, and microservices, and work with product, frontend, and QA teams to ship features from requirements to release."
        breadcrumbLinks={breadcrumbLinks}
      />
      <Counter isColorMode={true} />
      <Progresswork isColorMode={true} />
      <section className="dark:bg-darkmode">
        <div className="container mx-auto max-w-6xl px-4">
          <h2 className="mb-8 text-3xl font-bold text-midnight_text dark:text-white">Experience</h2>
          <ul className="space-y-6">
            {experience.map(({ role, dates, description }) => (
              <li key={role} className="border-b border-border pb-6 dark:border-dark_border">
                <h3 className="text-xl font-semibold text-midnight_text dark:text-white">{role}</h3>
                {dates && <p className="mt-1 text-sm text-grey dark:text-white/70">{dates}</p>}
                <p className="mt-2 text-base text-grey dark:text-white/70">{description}</p>
              </li>
            ))}
          </ul>
          <h2 className="mb-4 mt-10 text-3xl font-bold text-midnight_text dark:text-white">Education</h2>
          <p className="text-lg font-semibold text-midnight_text dark:text-white">Bachelor of Informatics</p>
          <p className="mt-1 text-base text-grey dark:text-white/70">
            Universitas Ahmad Dahlan, Yogyakarta · 2021–2025 · GPA 3.58/4.00
          </p>
        </div>
      </section>
    </>
  );
};

export default page;
