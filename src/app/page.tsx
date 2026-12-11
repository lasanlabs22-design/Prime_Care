import { About } from "@/components/sections/About";
import { Appointment } from "@/components/sections/Appointment";
import { Doctors } from "@/components/sections/Doctors";
import { Faq } from "@/components/sections/Faq";
import { Hero, QuickActions } from "@/components/sections/Hero";
import { Offers } from "@/components/sections/Offers";
import { Reviews } from "@/components/sections/Reviews";
import { Specialities } from "@/components/sections/Specialities";
import { SurgeryExplorer } from "@/components/sections/SurgeryExplorer";
import { Visit } from "@/components/sections/Visit";
import { Journey, WhyUs } from "@/components/sections/WhyUs";

export default function Home() {
  return (
    <>
      <Hero />
      <QuickActions />
      <About />
      <Doctors />
      <Specialities />
      <SurgeryExplorer />
      <WhyUs />
      <Offers />
      <Journey />
      <Reviews />
      <Appointment />
      <Faq />
      <Visit />
    </>
  );
}
