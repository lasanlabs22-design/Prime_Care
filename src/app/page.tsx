import { Appointment } from "@/components/sections/Appointment";
import { Departments } from "@/components/sections/Departments";
import { Doctors } from "@/components/sections/Doctors";
import { Faq } from "@/components/sections/Faq";
import { Hero } from "@/components/sections/Hero";
import { Offers } from "@/components/sections/Offers";
import { Promises, Stats } from "@/components/sections/Promises";
import { SignatureWork } from "@/components/sections/SignatureWork";
import { Techniques } from "@/components/sections/Techniques";
import { Visit } from "@/components/sections/Visit";
import { Journey, WhyUs } from "@/components/sections/WhyUs";
import { SectionHead } from "@/components/ui/SectionHead";

export default function Home() {
  return (
    <>
      <Hero />
      <Promises />
      <Stats />
      <section id="specialities" className="section">
        <div className="wrap">
          <SectionHead eyebrow="Our Specialities" title="Departments &" accent="Treatments" lead="Specialist care across five departments, all under one roof." />
          <div className="mt-8">
            <Departments />
          </div>
        </div>
      </section>
      <Techniques />
      <SignatureWork />
      <Doctors />
      <WhyUs />
      <Offers />
      <Journey />
      <Appointment />
      <Faq />
      <Visit />
    </>
  );
}
