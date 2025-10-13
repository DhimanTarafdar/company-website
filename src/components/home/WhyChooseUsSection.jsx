import SectionTitleDescription from "../common/SectionTitleDescription";
import WhyChooseUsCard from "./WhyChooseUsCard";
import {
  Clock,
  Cpu,
  Handshake,
  Headphones,
  SearchCheck,
  ShoppingCart,
  SmilePlus,
  ThumbsUp,
} from "lucide-react";

export const cards = [
  {
    cardTitle: "সময়মতো ডেলিভারী",
    icon: <Clock className="text-[#95E200]" size={40} />,
    alt: "সময়সাপেক্ষ কাজ আইকন",
    cardDescription:
      "আমরা জানি আপনার সময়ের মূল্য। তাই প্রতিটি প্রজেক্ট deadline এর আগেই complete করা আমাদের লক্ষ্য। সুপরিকল্পিত execution এর মাধ্যমে আপনার ওয়েবসাইট নির্ধারিত সময়ে launch হয়।",
  },
  {
    cardTitle: "কাস্টমার সন্তুষ্টি",
    icon: <SmilePlus className="text-[#95E200]" size={40} />,
    alt: "সন্তুষ্ট ক্লায়েন্ট আইকন",
    cardDescription:
      "আপনার সন্তুষ্টিই আমাদের লক্ষ্য। ৯০% এর বেশি client আবার আমাদের সেবা নেন। প্রতিটি কাজে আমরা আপনার expectation ছাড়িয়ে যাওয়ার চেষ্টা করি।",
  },
  {
    cardTitle: "বিশ্বাসযোগ্যতা",
    icon: <Handshake className="text-[#95E200]" size={40} />,
    alt: "বিশ্বাসযোগ্য আইকন",
    cardDescription:
      "স্বচ্ছতা ও সততাই আমাদের পরিচয়। প্রথম আলোচনা থেকে final delivery পর্যন্ত সব কিছু open communication এ। কোনো hidden cost নেই, আছে শুধু আপনার প্রতি commitment।",
  },
  {
    cardTitle: "সাশ্রয়ী মূল্য",
    icon: <ShoppingCart className="text-[#95E200]" size={40} />,
    alt: "সাশ্রয়ী মূল্য আইকন",
    cardDescription:
      "ভালো মানের website মানেই আকাশছোঁয়া দাম নয়। reasonable price এ আমরা দিই premium quality। startup থেকে enterprise - সবার budget এর জন্য আছে উপযুক্ত solution।",
  },
  {
    cardTitle: "বাস্তব অভিজ্ঞতা",
    icon: <ThumbsUp className="text-[#95E200]" size={40} />,
    alt: "অভিজ্ঞতা সমৃদ্ধ আইকন",
    cardDescription:
      "২+ বছরে ৫০+ টি successful project সম্পন্ন করেছি। বিভিন্ন ব্যবসার সাথে কাজ করে পেয়েছি practical experience যা আপনার digital success এ কাজে লাগবে।",
  },
  {
    cardTitle: "SEO ফ্রেন্ডলি ডিজাইন",
    icon: <SearchCheck className="text-[#95E200]" size={40} />,
    alt: "এসইও ফ্রেন্ডলি আইকন",
    cardDescription:
      "শুধু সুন্দর দেখালেই হবে না, Google এ খুঁজে পেতে হবে। আমরা প্রতিটি website তৈরি করি proper SEO structure মেনে যাতে আপনার online visibility বাড়ে।",
  },
  {
    cardTitle: "আধুনিক প্রযুক্তি",
    icon: <Cpu className="text-[#95E200]" size={40} />,
    alt: "আধুনিক প্রযুক্তি আইকন",
    cardDescription:
      "আমরা Next.js, React এর মতো cutting-edge technology ব্যবহার করি যা দ্রুত, secure ও scalable। আপনার business grow করলে website ও সহজেই adapt হবে - কোনো limitation ছাড়াই।",
  },
  {
    cardTitle: "নিরবিচ্ছিন্ন সাপোর্ট",
    icon: <Headphones className="text-[#95E200]" size={40} />,
    alt: "নিরবিচ্ছিন্ন সাপোর্ট আইকন",
    cardDescription:
      "Website launch এর পরও আমরা পাশে থাকি। technical issue হোক বা content update - যেকোনো সময় আমাদের team ready। আমরা বিশ্বাস করি long-term partnership এ।",
  },
];

export default function WhyChooseUsSection() {
  return (
    <div className="max-w-screen-xl mx-auto mt-28  px-4 xl:px-0">
      {/* title and description */}
      <SectionTitleDescription
        title={"কেন "}
        colorTitle={"আমাদের বেছে নেবেন?"}
        des={
          "আমরা আপনার চাহিদা মাথায় রেখে ওয়েবসাইট তৈরি করি, যাতে আপনার প্রত্যাশা সম্পূর্ণরূপে  পূরণ হয়। আমাদের কাজের মূল ভিত্তি: বিশ্বাসযোগ্যতা, সময়ানুবর্তিতা এবং ক্লায়েন্ট সন্তুষ্টি।"
        }
      ></SectionTitleDescription>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 xl:gap-6">
        {cards.map((card, index) => {
          return (
            <WhyChooseUsCard
              key={index}
              imageSource={card.imageSource}
              alt={card.alt}
              cardTitle={card.cardTitle}
              icon={card.icon}
              cardDescription={card.cardDescription}
            ></WhyChooseUsCard>
          );
        })}
      </div>
    </div>
  );
}
