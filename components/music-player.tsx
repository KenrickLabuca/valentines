"use client"

import { useState, useRef, useEffect } from "react"
import { Volume2, VolumeX } from "lucide-react"
import { Button } from "@/components/ui/button"

export function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  useEffect(() => {
    // Create a simple romantic melody using the Web Audio API
    // We'll use a placeholder approach since we can't bundle audio files easily
    audioRef.current = null
  }, [])

  const togglePlay = () => {
    if (!audioRef.current) {
      // Create audio context and generate a gentle melody
      const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      const ctx = new AudioContextClass()

      // Create a gentle oscillator for ambient romantic sound
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      const osc2 = ctx.createOscillator()
      const gain2 = ctx.createGain()

      osc.type = "sine"
      osc.frequency.setValueAtTime(440, ctx.currentTime) // A4
      gain.gain.setValueAtTime(0.05, ctx.currentTime)

      osc2.type = "sine"
      osc2.frequency.setValueAtTime(554.37, ctx.currentTime) // C#5
      gain2.gain.setValueAtTime(0.03, ctx.currentTime)

      // Gentle frequency modulation for a dreamy effect
      const lfo = ctx.createOscillator()
      const lfoGain = ctx.createGain()
      lfo.frequency.setValueAtTime(0.5, ctx.currentTime)
      lfoGain.gain.setValueAtTime(5, ctx.currentTime)
      lfo.connect(lfoGain)
      lfoGain.connect(osc.frequency)
      lfoGain.connect(osc2.frequency)

      osc.connect(gain)
      gain.connect(ctx.destination)
      osc2.connect(gain2)
      gain2.connect(ctx.destination)

      lfo.start()
      osc.start()
      osc2.start()

      audioRef.current = { ctx, osc, osc2, gain, gain2, lfo } as unknown as HTMLAudioElement
      setIsPlaying(true)
    } else {
      const audio = audioRef.current as unknown as {
        ctx: AudioContext
        gain: GainNode
        gain2: GainNode
      }
      if (isPlaying) {
        audio.gain.gain.setValueAtTime(0, audio.ctx.currentTime)
        audio.gain2.gain.setValueAtTime(0, audio.ctx.currentTime)
        setIsPlaying(false)
      } else {
        audio.gain.gain.setValueAtTime(0.05, audio.ctx.currentTime)
        audio.gain2.gain.setValueAtTime(0.03, audio.ctx.currentTime)
        setIsPlaying(true)
      }
    }
  }

  return (
    <Button
      variant="outline"
      size="icon"
      className="fixed bottom-6 right-6 z-50 h-12 w-12 rounded-full bg-card border-border shadow-lg transition-all duration-300 hover:scale-110 hover:shadow-xl"
      onClick={togglePlay}
      aria-label={isPlaying ? "Pause music" : "Play music"}
    >
      {isPlaying ? (
        <Volume2 className="h-5 w-5 text-primary" />
      ) : (
        <VolumeX className="h-5 w-5 text-muted-foreground" />
      )}
    </Button>
  )
}
