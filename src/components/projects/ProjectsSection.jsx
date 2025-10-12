import SectionTitleDescription from '../common/SectionTitleDescription'
import ProjectCard from './ProjectCard'
import Link from 'next/link'
import { Button } from '../ui/button'
import { MoveRight } from 'lucide-react'

export const projects = [
    {
        "title": "School of Super Kids",
        "des": "An interactive online coding education platform designed for young learners in Bangladesh. Features live one-to-one classes where little programmers and junior programmers learn programming fundamentals through engaging sessions. The platform empowers Bangladeshi kids with coding skills, offering personalized instruction and a structured curriculum to help them excel in the digital world,...",
        "image": "/images/project-images/schoolofsuperkids.png",
        "alt": "school of super kids website image",
        "url": "https://www.schoolofsuperkids.com"
    },
    {
        "title": "Food Bridge",
        "des": "A food sharing platform that connects food donors with people in need. Users can donate surplus food, browse available donations, and help reduce food waste while supporting the community.,...",
        "image": "/images/project-images/food-bridge.png",
        "alt": "food bridge website image",
        "url": "https://foodbridge-1.web.app"
    },
    {
        "title": "Nivash",
        "des": "A comprehensive real estate platform where users can browse, search, and find their dream properties. Features include property listings, detailed views, user authentication, and modern UI/UX design.,...",
        "image": "/images/project-images/nivash.png",
        "alt": "nivash website image",
        "url": "https://nivash-e352f.web.app"
    },
    {
        "title": "PlantPal",
        "des": "A comprehensive plant care and gardening platform that helps users manage their plants, track care schedules, and learn about plant cultivation. Features include plant identification, care reminders, and a community for plant enthusiasts.,...",
        "image": "/images/project-images/plant-pal.png",
        "alt": "plantpal website image",
        "url": "https://plantpal-425bc.web.app"
    },
    {
        "title": "Discount Pro",
        "des": "This project is a simple Coupon Collecting Application designed to help users easily find and use discount coupons for popular e-commerce shops in Bangladesh. There are a lot of ecommerce stores that provide various types of vouchers and coupon codes for discounts .,...",
        "image": "/images/project-images/discount-pro.png",
        "alt": "discount pro website image",
        "url": "https://discount-pro-200b8.web.app"
    },
    {
        "title": "Chill Gamer",
        "des": "The goal of this application is to provide a platform where users can explore and share game reviews.The application has a clean and responsive UI, focusing on simplicity and functionality to provide a chill experience,....",
        "image": "/images/project-images/chill-gamer.png",
        "alt": "chill gamer website image",
        "url": "https://game-review-4919a.web.app"
    },
    {
        "title": "Gadget Heaven",
        "des": "Gadget Heaven is a simple react based website for buying and gadgets . The site is build with only using React. The goal is to make a user friendly & modern responsive website,.....",
        "image": "/images/project-images/gadget-heaven.png",
        "alt": "gadget heaven website image",
        "url": "https://gadget-heaven-bd-101.surge.sh"
    },
    {
        "title": "Dream 11 Cricket Team",
        "des": "This is a React-based application where users can select and manage cricket players for a team. You can select at most 6 players to build your team. Let's start building your team!......",
        "image": "/images/project-images/dream-11-cricket-team.png",
        "alt": "dream 11 cricket team website image",
        "url": "https://unique-malasada-3b206c.netlify.app"
    },

]



export default function ProjectsSection() {
    return (
        <div className="max-w-screen-xl mx-auto mt-28 md:mt-36 flex-col justify-center items-center  px-4 xl:px-0">
            {/* project title */}
            <SectionTitleDescription
                title={"আমাদের "}
                colorTitle={"সাম্প্রতিক প্রোজেক্টসমূহ"}
                des={"আমাদের সাম্প্রতিক কিছু কাজ তুলে ধরা হলো । যার মধ্যে কিছু কাজ এখনো চলমান এবং কিছু কাজ সম্পূর্ণ হয়েছে, যেখানে আমরা ক্লায়েন্টদের চাহিদা অনুযায়ী ওয়েবসাইট তৈরি করেছি।"}
            >
            </SectionTitleDescription>

            {/* projects card container */}
            <div className="grid grid-cols-1 sm:grid-cols-2  lg:grid-cols-3 xl:grid-cols-4 gap-4 xl:gap-6">
                {
                    projects.map((project, index) => <ProjectCard project={project} key={index}></ProjectCard>)
                }
            </div>
           
        </div>
    )
}
