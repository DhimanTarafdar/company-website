import SectionTitleDescription from "../common/SectionTitleDescription";
import WhyChooseUsCard from "./WhyChooseUsCard";
import { Clock, Cpu, Handshake, Headphones, SearchCheck, ShoppingCart, SmilePlus, ThumbsUp } from 'lucide-react';


export const cards = [
    {
        cardTitle: "সময়মতো ডেলিভারী",
        icon: <Clock className="text-[#95E200]" size={40} />,
        alt: "সময়সাপেক্ষ কাজ আইকন",
        cardDescription: "আমরা সময়সীমার আগে কাজ শেষ করি, তাই আপনাকে অপেক্ষা করতে হয় না। আমাদের দক্ষ সেবার মাধ্যমে আপনার ওয়েবসাইট দ্রুত চালু হবে।"
    },
    {
        cardTitle: "কাস্টমার সন্তুষ্টি",
        icon: <SmilePlus className="text-[#95E200]" size={40} />,
        alt: "সন্তুষ্ট ক্লায়েন্ট আইকন",
        cardDescription: "আমাদের ওয়েব ডিজাইন এজেন্সি ক্লায়েন্টদের মধ্যে সেরা রেটিং পায়। কারণ আমরা বিশ্বাস করি, ক্লায়েন্টই রাজা!"
    },
    {
        cardTitle: "বিশ্বাসযোগ্যতা",
        icon: <Handshake className="text-[#95E200]" size={40} />,
        alt: "বিশ্বাসযোগ্য আইকন",
        cardDescription: "আপনার ওয়েবসাইট প্রথম ছাপ তৈরি করে। আমরা নিশ্চিত করি, বিশ্বকে দেখানোর সুযোগে বিশ্বাসও রয়েছে।"
    },
     {
        cardTitle: "সাশ্রয়ী মূল্য",
        icon: <ShoppingCart className="text-[#95E200]" size={40} />,
        alt: "সাশ্রয়ী মূল্য আইকন",
        cardDescription: "কোনও অপ্রত্যাশিত খরচ নেই! আমাদের ওয়েব ডিজাইন এজেন্সি মানসম্পন্ন সেবা প্রদান করে যা যেকোনও বাজেটের সাথে মানানসই।"
    },
    {
        cardTitle: "বাস্তব অভিজ্ঞতা",
        icon: <ThumbsUp className="text-[#95E200]" size={40} />,
        alt: "অভিজ্ঞতা সমৃদ্ধ আইকন",
        cardDescription: "২+ বছরের অভিজ্ঞতা, ৯০% রিটেনশন রেট এবং দক্ষতা নির্দেশ করে আমরা দেশের সেরা ডিজাইন কোম্পানি।"
    },
   
    {
        cardTitle: "SEO ফ্রেন্ডলি ডিজাইন",
        icon: <SearchCheck className="text-[#95E200]" size={40} />,
        alt: "এসইও ফ্রেন্ডলি আইকন",
        cardDescription: "এসইও ফ্রেন্ডলি ওয়েবসাইট তৈরি করা সময় ও খরচ উভয়ই বাঁচায় এবং ব্যবসার জন্য সঠিক সিদ্ধান্ত।"
    },
    {
        cardTitle: "আধুনিক প্রযুক্তি",
        icon: <Cpu className="text-[#95E200]" size={40} />,
        alt: "আধুনিক প্রযুক্তি আইকন",
        cardDescription: "আমরা দ্রুত, নিরাপদ এবং স্কেলযোগ্য ওয়েবসাইট তৈরি করতে সর্বশেষ ফ্রেমওয়ার্ক ও টুল ব্যবহার করি।"
    },
    {
        cardTitle: "নিরবিচ্ছিন্ন সাপোর্ট",
        icon: <Headphones className="text-[#95E200]" size={40} />,
        alt: "নিরবিচ্ছিন্ন সাপোর্ট আইকন",
        cardDescription: "আমরা কেবল ওয়েবসাইট তৈরি করি না; সম্পর্কও গড়ি। আমাদের দল ২৪/৭ সাপোর্ট এবং রক্ষণাবেক্ষণ নিশ্চিত করে।"
    },
];


export default function WhyChooseUsSection() {
    return (
        <div className="max-w-screen-xl mx-auto mt-28  px-4 xl:px-0">
            {/* title and description */}
            <SectionTitleDescription
                title={"কেন "}
                colorTitle={"আমাদের বেছে নেবেন?"}
                des={"আমরা আপনার চাহিদা মাথায় রেখে ওয়েবসাইট তৈরি করি, যাতে আপনার প্রত্যাশা সম্পূর্ণরূপে  পূরণ হয়। আমাদের কাজের মূল ভিত্তি: বিশ্বাসযোগ্যতা, সময়ানুবর্তিতা এবং ক্লায়েন্ট সন্তুষ্টি।"}
            >
            </SectionTitleDescription>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 xl:gap-6">
                {
                    cards.map((card, index) => {
                        return <WhyChooseUsCard key={index} imageSource={card.imageSource} alt={card.alt} cardTitle={card.cardTitle} icon={card.icon} cardDescription={card.cardDescription}>
                        </WhyChooseUsCard>
                    })
                }
            </div>
        </div>
    )
}