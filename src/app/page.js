import { MagicCardDemo } from "@/components/cards/DemoCard";
import { ThemeModeToggle } from "@/components/ModeToggle";
import { Button } from "@/components/ui/button";


export default function Home() {
  return (
    // dark:bg-black
    <div className="">
      <h1 className="text-3xl font-bold text-center">
        hello world!
      </h1>
      <div className="flex flex-row justify-center">
        <Button>Join Us</Button>
        <ThemeModeToggle></ThemeModeToggle>
        <MagicCardDemo></MagicCardDemo>
      
      </div>
    </div>
  );
}
