import { Appointment } from "@/components/sections/Appointment";
import { Doctors } from "@/components/sections/Doctors";
import { Faq } from "@/components/sections/Faq";
import { Hero } from "@/components/sections/Hero";
import { Marquee } from "@/components/sections/Marquee";
import { Offers } from "@/components/sections/Offers";
import { Specialities } from "@/components/sections/Specialities";
import { SurgeryExplorer } from "@/components/sections/SurgeryExplorer";
import { Visit } from "@/components/sections/Visit";
import { WhyUs } from "@/components/sections/WhyUs";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <Doctors />
      <Specialities />
      <SurgeryExplorer />
      <Offers />
      <WhyUs />
      <Appointment />
      <Faq />
      <Visit />
    </>
  );
}
