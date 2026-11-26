import React from 'react'
import { Metadata } from "next";
import Hero from '@/components/Home/Hero';
import Counter from '@/components/Home/Counter'
import Progresswork from '@/components/Home/WorkProgress';
import Services from '@/components/Home/Services';
import Contactform from '@/components/Home/Contact';
import PortfolioList from '@/components/portfolio/PortfolioList';
export const metadata: Metadata = {
  title: "Ilham Suryana | Software Developer",
  description:
    "Software developer with 3 years of backend and full-stack experience building web applications, REST APIs, and microservices with Go, Java, Node.js, React, and PostgreSQL.",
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
