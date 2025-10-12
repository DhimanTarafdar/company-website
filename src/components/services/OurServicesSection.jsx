import SectionTitleDescription from "../common/SectionTitleDescription";
import ServicesCard from "./ServicesCard";

export const services = [
  {
    serviceName: "ব্যবসা ওয়েবসাইট",
    imageSource: "/images/home-images/services/briefcase.svg",
    alt: "ব্যবসা ওয়েবসাইট আইকন"
  },
  {
    serviceName: "ই-কমার্স ওয়েবসাইট",
    imageSource: "/images/home-images/services/ecommerce.svg",
    alt: "ই-কমার্স ওয়েবসাইট আইকন"
  },
  {
    serviceName: "শিক্ষামূলক ওয়েবসাইট",
    imageSource: "/images/home-images/services/educational.svg",
    alt: "শিক্ষামূলক ওয়েবসাইট আইকন"
  },
  {
    serviceName: "পোর্টফোলিও ওয়েবসাইট",
    imageSource: "/images/home-images/services/portfolio.svg",
    alt: "পোর্টফোলিও ওয়েবসাইট আইকন"
  },
  {
    serviceName: "এজেন্সি ওয়েবসাইট",
    imageSource: "/images/home-images/services/agency.svg",
    alt: "এজেন্সি ওয়েবসাইট আইকন"
  },
  {
    serviceName: "বিনোদন ওয়েবসাইট",
    imageSource: "/images/home-images/services/entertainment.svg",
    alt: "বিনোদন ওয়েবসাইট আইকন"
  },
  {
    serviceName: "রেস্তোরাঁ ওয়েবসাইট",
    imageSource: "/images/home-images/services/restaurent.svg",
    alt: "রেস্তোরাঁ ওয়েবসাইট আইকন"
  },
  {
    serviceName: "স্বাস্থ্যসেবা ওয়েবসাইট",
    imageSource: "/images/home-images/services/doctor.svg",
    alt: "স্বাস্থ্যসেবা ওয়েবসাইট আইকন"
  },
  {
    serviceName: "ব্লগ ওয়েবসাইট",
    imageSource: "/images/home-images/services/blog.svg",
    alt: "ব্লগ ওয়েবসাইট আইকন"
  },
  {
    serviceName: "সাস ল্যান্ডিং পেজ",
    imageSource: "/images/home-images/services/landingpage.svg",
    alt: "সাস ল্যান্ডিং পেজ আইকন"
  },
  {
    serviceName: "মার্কেটিং ফার্ম ওয়েবসাইট",
    imageSource: "/images/home-images/services/marketing.svg",
    alt: "মার্কেটিং ফার্ম ওয়েবসাইট আইকন"
  },
  {
    serviceName: "ডিজিটাল প্রোডাক্ট স্টোর",
    imageSource: "/images/home-images/services/digitalproduct.svg",
    alt: "ডিজিটাল প্রোডাক্ট স্টোর ওয়েবসাইট আইকন"
  },
];

export default function OurServicesSection() {
  return (
    // 1. Added horizontal padding `px-4` for mobile devices.
    <div className="max-w-screen-xl mx-auto mt-28 md:mt-36 md:mt-36  px-4 xl:px-0">
      {/* title and description */}
      <SectionTitleDescription
        title={"আমাদের"}
        colorTitle={"সেবাসমূহ"}
        des={"কাস্টম ওয়েবসাইট, আধুনিক ডিজাইন ও ই-কমার্স সমাধান—আপনার ব্যবসার অনলাইন উপস্থিতি হবে আরও শক্তিশালী।"}
      >
      </SectionTitleDescription>

      {/* services card container section */}
      {/* 2. Made the grid responsive. */}
      {/* - `grid-cols-2`: Default for mobile (2 columns) */}
      {/* - `md:grid-cols-3`: 3 columns on medium screens (tablets) */}
      {/* - `lg:grid-cols-4`: 4 columns on large screens (desktops), preserving your original design. */}
      {/* 3. Made the gap responsive for better spacing on smaller screens. */}
      {/* mt-12 */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 xl:gap-6 ">
        {
          services.map((service, index) => {
            return <ServicesCard key={index} imageSource={service.imageSource} alt={service.alt} serviceName={service.serviceName}>
            </ServicesCard>
          })
        }
      </div>
    </div>
  )
}