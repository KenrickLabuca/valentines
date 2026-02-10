"use client"

import { Heart } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative flex flex-col items-center justify-center gap-6 py-20 px-4 text-center">
      <div
        className="inline-flex items-center justify-center"
        style={{ animation: "pulse-glow 2s ease-in-out infinite" }}
      >
        <Heart className="h-16 w-16 fill-primary text-primary" />
      </div>
      <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl tracking-tight text-foreground text-balance">
        {"Happy Valentine's Day"}
      </h1>
      <p className="max-w-md text-lg md:text-xl text-muted-foreground leading-relaxed">
        You make my life more beautiful every day.
      </p>
    </section>
  )
}
