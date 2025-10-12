import ContactUsSection from "@/components/contact-us/ContactUsSection";
import { FaqSection } from "@/components/home/FaqSection";
import { PricingSection } from "@/components/pricing/PricingSection";


export default function PricingPage() {
    return (
        <div className="">
            {/* pricing section */}
            <section className="">
              <PricingSection></PricingSection>
            </section>

            {/* faq section */}
            <FaqSection></FaqSection>

            {/* contact us section */}
            <section className="">
                <ContactUsSection></ContactUsSection>
            </section>
        </div>
    )
}
