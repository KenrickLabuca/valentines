import { FloatingHearts } from "@/components/floating-hearts"
import { HeroSection } from "@/components/hero-section"
import { LoveMessage } from "@/components/love-message"
import { PhotoSection } from "@/components/photo-section"
import { ValentineQuestion } from "@/components/valentine-question"
import { ValentineFooter } from "@/components/valentine-footer"
import { MusicPlayer } from "@/components/music-player"

export default function Page() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      <FloatingHearts />
      <div className="relative z-10">
        <HeroSection />
        <LoveMessage />
        <PhotoSection />
        <ValentineQuestion />
        <ValentineFooter />
      </div>
      <MusicPlayer />
    </main>
  )
}
