import React from 'react'
import { Metadata } from "next";
import Hero from '@/components/Home/Hero';
import Counter from '@/components/Home/Counter'
import Progresswork from '@/components/Home/WorkProgress';
import Services from '@/components/Home/Services';
import Contactform from '@/components/Home/Contact';
import PortfolioList from '@/components/portfolio/PortfolioList';
export const metadata: Metadata = {
  title: "Ilham Suryana | Backend Developer",
  description:
    "Backend Developer with 2+ years of experience in Golang, Node.js, and Python, also skilled in React and Next.js on the frontend, building production services and multi-tenant SaaS modules.",
};

export default function Home() {
  return (
    <main>
      <Hero />
      <PortfolioList showHeading />
      <Counter isColorMode={false} />
      <Progresswork isColorMode={false} />
      <Services />
      {/* <Testimonial /> */}
      {/* <Blog /> */}
      <Contactform />
    </main>
  )
}
