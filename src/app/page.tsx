import { Appointment } from "@/components/sections/Appointment";
import { Doctors } from "@/components/sections/Doctors";
import { Faq } from "@/components/sections/Faq";
import { Hero } from "@/components/sections/Hero";
import { Offers } from "@/components/sections/Offers";
import { Promises, Stats } from "@/components/sections/Promises";
import { Specialities } from "@/components/sections/Specialities";
import { SurgeryExplorer } from "@/components/sections/SurgeryExplorer";
import { Visit } from "@/components/sections/Visit";
import { Journey, WhyUs } from "@/components/sections/WhyUs";

export default function Home() {
  return (
    <>
      <Hero />
      <Promises />
      <Stats />
      <Doctors />
      <Specialities />
      <SurgeryExplorer />
      <WhyUs />
      <Offers />
      <Journey />
      <Appointment />
      <Faq />
      <Visit />
    </>
  );
}
