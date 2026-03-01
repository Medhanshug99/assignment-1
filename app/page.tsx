import Hero from "@/components/Hero";
import ScrollVisual from "@/components/ScrollVisual";

export default function Home() {
  return (
    <main className="bg-black">
      <Hero />
      <ScrollVisual />
      {/* Spacer to allow for detailed scrolling experience */}
      <div className="h-screen bg-black flex items-center justify-center">
        <p className="text-white/30 tracking-widest uppercase text-sm">End of Experience</p>
      </div>
    </main>
  );
}
