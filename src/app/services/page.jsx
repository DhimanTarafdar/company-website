import ContactUsSection from "@/components/contact-us/ContactUsSection";
import ReviewSection from "@/components/home/ReviewSection";
import { PricingSection } from "@/components/pricing/PricingSection";
import OurServicesSection from "@/components/services/OurServicesSection";

export default function ServicesPage() {
    return (
        <div className="">
            {/* our services section */}
            <OurServicesSection></OurServicesSection>

            {/* review section */}
            <ReviewSection></ReviewSection>

            {/* pricing section */}
            <PricingSection></PricingSection>


            {/* contact us section */}
            <ContactUsSection></ContactUsSection>
        </div>
    )
}
