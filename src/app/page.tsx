import { Appointment } from "@/components/sections/Appointment";
import { CareSteps, Hospital, Maternity, SecondOpinion, Stories } from "@/components/sections/Care";
import { Departments } from "@/components/sections/Departments";
import { Experts } from "@/components/sections/Experts";
import { Family } from "@/components/sections/Family";
import { Faq } from "@/components/sections/Faq";
import { Hero } from "@/components/sections/Hero";
import { Insurance } from "@/components/sections/Insurance";
import { Promises, Stats } from "@/components/sections/Promises";
import { SignatureWork } from "@/components/sections/SignatureWork";
import { Techniques } from "@/components/sections/Techniques";
import { Visit } from "@/components/sections/Visit";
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
      <section id="doctors" className="section bg-lilac">
        <div className="wrap">
          <SectionHead eyebrow="Our Consultants" title="Meet our" accent="experts" lead="Choose a doctor by speciality, or type the problem you need help with." />
          <Experts />
        </div>
      </section>
      <Family />
      <Insurance />
      <Maternity />
      <CareSteps />
      <Hospital />
      <SecondOpinion />
      <Stories />
      <Appointment />
      <Faq />
      <Visit />
    </>
  );
}
