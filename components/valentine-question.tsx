"use client"

import { useState, useRef, useCallback } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Heart } from "lucide-react"

export function ValentineQuestion() {
  const [accepted, setAccepted] = useState(false)
  const noButtonRef = useRef<HTMLButtonElement>(null)

  const handleNoHover = useCallback(() => {
    if (!noButtonRef.current) return
    const btn = noButtonRef.current
    const maxX = window.innerWidth - btn.offsetWidth - 20
    const maxY = window.innerHeight - btn.offsetHeight - 20
    const newX = Math.random() * maxX
    const newY = Math.random() * maxY
    btn.style.position = "fixed"
    btn.style.left = `${newX}px`
    btn.style.top = `${newY}px`
    btn.style.zIndex = "50"
  }, [])

  if (accepted) {
    return (
      <section className="flex justify-center px-4 py-16">
        <Card className="max-w-md w-full bg-card border-primary shadow-xl">
          <CardContent className="flex flex-col items-center gap-6 p-8 text-center">
            <div className="flex gap-2">
              <Heart className="h-10 w-10 fill-primary text-primary animate-bounce" />
              <Heart className="h-10 w-10 fill-accent text-accent animate-bounce" style={{ animationDelay: "0.2s" }} />
              <Heart className="h-10 w-10 fill-primary text-primary animate-bounce" style={{ animationDelay: "0.4s" }} />
            </div>
            <h2 className="font-serif text-4xl md:text-5xl text-primary">
              {"Yay!"}
            </h2>
            <p className="text-xl text-card-foreground leading-relaxed">
              {"I love you forever"}
            </p>
            <p className="text-6xl" role="img" aria-label="hearts">
              {"♥♥♥"}
            </p>
          </CardContent>
        </Card>
      </section>
    )
  }

  return (
    <section className="flex justify-center px-4 py-16">
      <Card className="max-w-md w-full bg-card border-border shadow-lg">
        <CardContent className="flex flex-col items-center gap-8 p-8 text-center">
          <Heart className="h-12 w-12 fill-primary text-primary" style={{ animation: "pulse-glow 2s ease-in-out infinite" }} />
          <h2 className="font-serif text-3xl md:text-4xl text-foreground text-balance">
            Will you be my Valentine?
          </h2>
          <div className="flex items-center gap-4">
            <Button
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-8 py-6 rounded-full shadow-lg transition-all duration-300 hover:scale-110 hover:shadow-xl"
              onClick={() => setAccepted(true)}
            >
              {"Yes!"}
            </Button>
            <Button
              ref={noButtonRef}
              size="lg"
              variant="outline"
              className="border-border text-muted-foreground hover:text-foreground text-lg px-8 py-6 rounded-full transition-all duration-300 bg-transparent"
              onMouseEnter={handleNoHover}
              onTouchStart={handleNoHover}
            >
              No
            </Button>
          </div>
          <p className="text-sm text-muted-foreground">
            {"(Try clicking No... I dare you)"}
          </p>
        </CardContent>
      </Card>
    </section>
  )
}
