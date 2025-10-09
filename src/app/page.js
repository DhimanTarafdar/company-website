
import HeroSection from "@/components/home/HeroSection";
import ReviewMarqueeSection from "@/components/home/ReviewMarqueeSection";



export default function Home() {
  return (
    // dark:bg-black
    <div className="mt-28">
      {/* hero section */}
      <div className="mb-40">
        <HeroSection></HeroSection>
      </div>
      {/*review marquee*/}
      <div>
       <ReviewMarqueeSection></ReviewMarqueeSection>
      </div>

    </div>
  );
}
