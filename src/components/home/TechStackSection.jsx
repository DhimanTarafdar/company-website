
import SectionTitleDescription from '../common/SectionTitleDescription'
import TechStackCard from './TechStackCard'

export const technologies = [
    {
        "title": "JavaScript",
        "image": "/images/tech-images/js.png",
        "alt": "js logo",
        "des": "পুনঃব্যবহারযোগ্য কম্পোনেন্ট দিয়ে ইউজার ইন্টারফেস তৈরির জন্য একটি জাভাস্ক্রিপ্ট লাইব্রেরি।"
    },
    {
        "title": "React",
        "image": "/images/tech-images/reactjs.png",
        "alt": "react js logo",
        "des": "পুনঃব্যবহারযোগ্য কম্পোনেন্ট দিয়ে ইউজার ইন্টারফেস তৈরির জন্য একটি জাভাস্ক্রিপ্ট লাইব্রেরি।"
    },
    {
        "title": "Next.js",
        "image": "/images/tech-images/nextjs.png",
        "alt": "next js logo",
        "des": "সার্ভার-সাইড রেন্ডারিং এবং স্ট্যাটিক সাইট জেনারেশন সহ ফুল-স্ট্যাক React অ্যাপ্লিকেশন তৈরি করুন।"
    },
    {
        "title": "Shadcn/ui",
        "image": "/images/tech-images/shadcn.png",
        "alt": "shadcn logo",
        "des": "Radix UI এবং Tailwind CSS দিয়ে তৈরি পুনঃব্যবহারযোগ্য কম্পোনেন্টের একটি সংগ্রহ।"
    },
    {
        "title": "Tailwind CSS",
        "image": "/images/tech-images/tailwindcss.png",
        "alt": "tailwindcss logo",
        "des": "দ্রুত UI ডেভেলপমেন্টের জন্য একটি utility-first CSS ফ্রেমওয়ার্ক।"
    },
    {
        "title": "Express.js",
        "image": "/images/tech-images/expressjs.png",
        "alt": "expressjs logo",
        "des": "একটি মিনিমাল এবং নমনীয় Node.js ওয়েব অ্যাপ্লিকেশন ফ্রেমওয়ার্ক।"
    },
    {
        "title": "MongoDB",
        "image": "/images/tech-images/mongodb.png",
        "alt": "mongodb logo",
        "des": "আধুনিক অ্যাপ্লিকেশনের জন্য একটি জনপ্রিয় NoSQL ডাটাবেস।"
    },
    {
        "title": "PostgreSQL",
        "image": "/images/tech-images/postgres.png",
        "alt": "postgreSQL logo",
        "des": "একটি শক্তিশালী, ওপেন-সোর্স রিলেশনাল ডাটাবেস ম্যানেজমেন্ট সিস্টেম যা এর স্থায়িত্ব এবং বৈশিষ্ট্য-সমৃদ্ধ ক্ষমতার জন্য পরিচিত।"
    },
    {
        "title": "Firebase",
        "image": "/images/tech-images/firebase.png",
        "alt": "firebase logo",
        "des": "গুগলের একটি সমন্বিত অ্যাপ ডেভেলপমেন্ট প্ল্যাটফর্ম।"
    },
    {
        "title": "Mongoose",
        "image": "/images/tech-images/mongoose.png",
        "alt": "mongoose logo",
        "des": "Mongoose হলো MongoDB এর জন্য একটি ODM (Object Data Modeling) লাইব্রেরি, যা Node.js অ্যাপ্লিকেশনে ডেটা মডেলিং এবং ইন্টারঅ্যাকশন সহজ করে।"
    },
    {
        "title": "Prisma",
        "image": "/images/tech-images/prisma.png",
        "alt": "prisma logo",
        "des": "Node.js এবং TypeScript এর জন্য একটি নেক্সট-জেনারেশন ORM, যা টাইপ-সেফ কুয়েরির মাধ্যমে ডাটাবেস অ্যাক্সেস সহজ করে।"
    }
]

export default function TechStackSection() {
    return (
        <div>

            <div className="max-w-screen-xl mx-auto mt-28  px-4 xl:px-0">
                {/* section title and des */}
                <div className="flex justify-center items-center">
                    <SectionTitleDescription
                        title={"আমাদের "}
                        colorTitle={"ব্যবহৃত প্রযুক্তিসমূহ"}
                        des={"আমরা আধুনিক প্রযুক্তি ব্যবহার করে ওয়েবসাইট তৈরি করি, যা যেকোনো ডিভাইসে স্মুথ এবং ব্যবহার সহজ করে।"}
                    >
                    </SectionTitleDescription>
                </div>
                {/* techstack card container */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 xl:gap-6 ">
                    {
                        technologies.map((tech, index) => {
                            return <TechStackCard tech={tech} key={index}></TechStackCard>
                        })
                    }
                </div>
            </div>


        </div>
    )
}
