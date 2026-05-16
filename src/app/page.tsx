import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Impact from "@/components/sections/Impact";
import Programs from "@/components/sections/Programs";
import Gallery from "@/components/sections/Gallery";
import WhyCollaborate from "@/components/sections/WhyCollaborate";
import RequestSession from "@/components/sections/RequestSession";
import Testimonials from "@/components/sections/Testimonials";
import Volunteer from "@/components/sections/Volunteer";
import Timeline from "@/components/sections/Timeline";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Impact />
      <Programs />
      <Gallery />
      <WhyCollaborate />
      <Timeline />
      <Testimonials />
      <RequestSession />
      <Volunteer />
    </>
  );
}
