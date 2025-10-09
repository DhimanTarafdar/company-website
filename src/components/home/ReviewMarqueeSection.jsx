import { ReviewMarquee } from "./ReviewMarquee";


export default function ReviewMarqueeSection() {
  return (
    <div className="py-12 max-w-screen-xl mx-auto">
      {/* Header Section */}
      <div className="mb-12 sm:mb-16 lg:mb-20 text-center px-4">
        <h2 className="mb-4 sm:mb-6 bg-gradient-to-r from-pink-500 via-blue-400 to-purple-600 bg-clip-text text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-primary leading-tight">
          Hear From Our Satisfied Students
        </h2>
        <p className="max-w-2xl mx-auto text-center text-lg sm:text-xl text-primary leading-relaxed">
          Discover how our students transformed their careers and achieved their
          dreams at leading tech companies worldwide.
        </p>
      </div>
      <div className="flex justify-center items-center">
        <ReviewMarquee></ReviewMarquee>
      </div>
    </div>
  );
}
