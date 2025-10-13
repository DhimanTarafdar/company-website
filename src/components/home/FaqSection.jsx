import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import SectionTitleDescription from "../common/SectionTitleDescription";
import { Card } from "../ui/card";

export function FaqSection() {
  const faqs = [
    {
      ques: "আপনারা কী ধরনের ওয়েবসাইট তৈরি করেন?",
      ans: "আমরা বিভিন্ন ধরনের ওয়েবসাইট তৈরি করি যেমন: ব্যবসায়িক ওয়েবসাইট, ই-কমার্স প্ল্যাটফর্ম, পোর্টফোলিও সাইট, কর্পোরেট ওয়েবসাইট, শিক্ষা প্ল্যাটফর্ম, রেস্তোরাঁ ও সেবা ভিত্তিক ওয়েবসাইট, SaaS অ্যাপ্লিকেশন এবং কাস্টম ওয়েব সলিউশন। আমরা Next.js, React এবং modern technology ব্যবহার করে responsive এবং SEO-friendly ওয়েবসাইট তৈরি করি।",
    },
    {
      ques: "একটি ওয়েবসাইট তৈরি করতে কত খরচ হয়?",
      ans: "খরচ নির্ভর করে আপনার প্রয়োজনীয়তার উপর। একটি সাধারণ ব্যবসায়িক ওয়েবসাইট ৳১৫,০০০ থেকে শুরু, মাঝারি মানের কাস্টম ওয়েবসাইট ৳৩০,০০০-৳৭৫,০০০ এবং সম্পূর্ণ ই-কমার্স সলিউশন ৳১,০০,০০০+ হতে পারে। প্রজেক্টের জটিলতা, ফিচার এবং ডিজাইনের উপর ভিত্তি করে আমরা একটি বিস্তারিত quotation প্রদান করি।",
    },
    {
      ques: "ওয়েবসাইট তৈরি হতে কতদিন সময় লাগে?",
      ans: "একটি সাধারণ ওয়েবসাইট (৫-৭ পেজ) তৈরি হতে ২-৩ সপ্তাহ, মাঝারি মানের ওয়েবসাইট (১০-১৫ পেজ) ৪-৬ সপ্তাহ এবং জটিল ই-কমার্স বা কাস্টম প্ল্যাটফর্ম ২-৩ মাস সময় লাগে। সময়সীমা নির্ভর করে প্রজেক্টের requirement, content এর প্রাপ্যতা এবং revision এর সংখ্যার উপর।",
    },
    {
      ques: "ওয়েবসাইট লাইভ করতে কি ডোমেইন ও হোস্টিং লাগবে?",
      ans: "হ্যাঁ, প্রতিটি ওয়েবসাইটের জন্য একটি ডোমেইন নেম (যেমন: yoursite.com) এবং হোস্টিং সার্ভিস প্রয়োজন। আমরা আপনাকে domain registration এবং reliable hosting setup করে দিতে পারি। বার্ষিক খরচ প্রায় ৳২,০০০-৳৫,০০০ (প্যাকেজ অনুযায়ী)। আপনার নিজস্ব domain-hosting থাকলে সেটাও ব্যবহার করা যাবে।",
    },
    {
      ques: "আমার কি ওয়েবসাইটের content ও ছবি সরবরাহ করতে হবে?",
      ans: "হ্যাঁ, আপনার ব্যবসার তথ্য, logo, product/service এর ছবি এবং text content প্রদান করলে ওয়েবসাইট আরো authentic হয়। যদি আপনার কাছে প্রস্তুত content না থাকে, আমরা professional content writing, photography এবং stock image সার্ভিস (অতিরিক্ত চার্জে) প্রদান করতে পারি।",
    },
    {
      ques: "পেমেন্ট কীভাবে এবং কখন করতে হবে?",
      ans: "আমরা সাধারণত তিন ধাপে পেমেন্ট নিয়ে থাকি: ১) প্রজেক্ট শুরুতে ৪০% advance, ২) ডিজাইন approval এর পর ৩০%, ৩) final delivery এর আগে বাকি ৩০%। আমরা bKash, Nagad payment গ্রহণ করি। প্রজেক্টের আগে একটি লিখিত চুক্তি করা হয়।",
    },
    {
      ques: "আমার ওয়েবসাইট কি mobile-friendly হবে?",
      ans: "অবশ্যই! আমরা তৈরি করা সকল ওয়েবসাইট সম্পূর্ণ responsive এবং mobile-friendly হয়। বর্তমানে ৭০%+ users mobile থেকে browse করেন, তাই আমরা mobile-first approach অনুসরণ করি। আপনার ওয়েবসাইট সব ধরনের device (mobile, tablet, desktop) এ perfectly কাজ করবে।",
    },
    {
      ques: "ওয়েবসাইট SEO-friendly হবে কি?",
      ans: "হ্যাঁ, আমরা basic on-page SEO সহ ওয়েবসাইট deliver করি যাতে রয়েছে: proper meta tags, structured data, sitemap, fast loading speed, mobile optimization এবং clean URL structure। Advanced SEO ranking এর জন্য আমরা আলাদা monthly SEO service প্রদান করি যাতে keyword research, content optimization এবং link building অন্তর্ভুক্ত থাকে।",
    },
    {
      ques: "ওয়েবসাইটে নিজে content update করতে পারবো?",
      ans: "হ্যাঁ, আমরা user-friendly admin panel/CMS দিয়ে ওয়েবসাইট তৈরি করি যাতে আপনি সহজেই text, images, products এবং pages নিজে update করতে পারবেন। Website handover এর সময় আমরা একটি training session দিই এবং documentation প্রদান করি। Technical knowledge ছাড়াই আপনি manage করতে পারবেন।",
    },
    {
      ques: "ই-কমার্স সাইটে payment gateway যুক্ত করা যাবে?",
      ans: "হ্যাঁ, আমরা local এবং international payment gateway integrate করি যেমন: bKash, Nagad, Rocket। সকল transaction নিরাপদ রাখতে SSL certificate এবং secure payment processing নিশ্চিত করা হয়। আপনার business requirement অনুযায়ী multiple payment options যুক্ত করা যায়।",
    },
    {
      ques: "আমার বর্তমান ওয়েবসাইট redesign বা update করতে পারবেন?",
      ans: "হ্যাঁ, আমরা existing website এর redesign, modernization এবং feature upgrade করি। পুরাতন ডিজাইন, slow loading, outdated technology বা security issues থাকলে আমরা সম্পূর্ণ overhaul করতে পারি। আপনার existing content এবং SEO ranking বজায় রেখে নতুন modern look দেওয়া হয়।",
    },
    {
      ques: "ওয়েবসাইটের ownership কার থাকবে?",
      ans: "সম্পূর্ণ payment এর পর ওয়েবসাইটের সম্পূর্ণ ownership আপনার হবে। আমরা source code, design files, domain access এবং hosting credentials সব কিছু handover করি। আপনার ওয়েবসাইটে আমাদের কোনো copyright claim থাকবে না এবং আপনি সম্পূর্ণ নিয়ন্ত্রণ পাবেন।",
    },
    {
      ques: "ওয়েবসাইট launch এর পর কি support পাবো?",
      ans: "হ্যাঁ, website launch এর পর ৩০ দিনের complimentary support দেওয়া হয় যেখানে bug fixing, minor adjustments এবং technical issues সমাধান করা হয়। এরপর আপনি monthly/annual maintenance package নিতে পারেন যাতে regular updates, security monitoring, backup এবং content updates অন্তর্ভুক্ত থাকে।",
    },
    {
      ques: "প্রজেক্ট চলাকালীন কিভাবে communication হবে?",
      ans: "আমরা নিয়মিত communication বিশ্বাস করি। প্রজেক্ট শুরুতে একজন dedicated project manager assign করা হয় যিনি আপনার সাথে phone, WhatsApp, email বা video call এর মাধ্যমে যোগাযোগ রাখবেন। প্রতিটি milestone এ progress update দেওয়া হয় এবং আপনার feedback অনুযায়ী কাজ করা হয়। আমরা সাধারণত ২৪ ঘণ্টার মধ্যে সকল query এর উত্তর দিই।",
    },
  ];

  return (
    <div className="max-w-screen-xl mx-auto mt-28 md:mt-36 px-4 lg:px-0">
      {/* title and description */}
      <SectionTitleDescription
        title={"কিছু "}
        colorTitle={"সাধারন প্রশ্নাবলী"}
        des={
          "ওয়েবসাইট তৈরি নিয়ে আপনার মনে প্রশ্ন? এখানে পাবেন সবচেয়ে জনপ্রিয় প্রশ্নের উত্তর।আমরা বিশ্বাস করি স্বচ্ছতা এবং যোগাযোগই সফল প্রজেক্টের ভিত্তি। আপনার যেকোনো জিজ্ঞাসায় আমরা সর্বদা প্রস্তুত।"
        }
      ></SectionTitleDescription>

      {/* right: accordion card bg-[#0b1116] bg-[#0f1720]  */}
      <div className="md:col-span-2">
        <Card className="px-4">
          <Accordion
            type="single"
            collapsible
            className="w-full"
            defaultValue="item-1"
          >
            {faqs.map((faq, index) => {
              return (
                <AccordionItem key={index} value={`item-${index}`}>
                  <AccordionTrigger className="flex justify-between items-center py-4 text-base md:text-xl !font-normal hover:text-light-green cursor-pointer">
                    {faq.ques}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm md:text-lg !font-normal text-muted-foreground">
                    {faq.ans}
                  </AccordionContent>
                </AccordionItem>
              );
            })}
          </Accordion>
        </Card>
      </div>
    </div>
  );
}
