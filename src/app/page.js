import ContactUsSection from "@/components/contact-us/ContactUsSection";
import HeroSection from "@/components/home/HeroSection";
import { PricingSection } from "@/components/pricing/PricingSection";
import OurServicesSection from "@/components/services/OurServicesSection";
import TechStackSection from "@/components/home/TechStackSection";
import ProjectsSection from "@/components/projects/ProjectsSection";
import ReviewSection from "@/components/home/ReviewSection";
import WhyChooseUsSection from "@/components/home/WhyChooseUsSection";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { MoveRight } from "lucide-react";
import { FaqSection } from "@/components/home/FaqSection";




export default function Home() {
  return (
    // dark:bg-black
    <div className="">

      {/* hero section */}
      <section className=" ">
        <HeroSection className=""></HeroSection>
      </section>


      {/* services section */}
      <section id="services">
        <OurServicesSection></OurServicesSection>
      </section>

      {/* Tech Stack section*/}
      <section>
        <TechStackSection></TechStackSection>
      </section>



      {/* projects section */}
      <section className="max-w-screen-xl mx-auto">
        <ProjectsSection></ProjectsSection>
        {/* see more projects button */}
        <div className="flex justify-center items-center mt-6">
          <Link href="/projects" className="cursor-pointer">
            <Button className="cursor-pointer bg-light-green hover:bg-light-green-hover" >
              আরো প্রজেক্টেস দেখুন
              <MoveRight />
            </Button>
          </Link>
        </div>
      </section>

      {/* review section */}
      <section >
        <ReviewSection></ReviewSection>
      </section>


      {/* pricing section */}
      <section >
        <PricingSection></PricingSection>
      </section>

      {/* why choose us section */}
      <section>
        <WhyChooseUsSection></WhyChooseUsSection>
      </section>

      {/* faq section */}
      <section>
        <FaqSection></FaqSection>
      </section>


      {/* contact us section */}
      <section >
        <ContactUsSection></ContactUsSection>
      </section>

    </div>
  );
}
