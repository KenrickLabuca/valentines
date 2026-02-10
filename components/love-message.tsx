import { Card, CardContent } from "@/components/ui/card"
import { Heart } from "lucide-react"

export function LoveMessage() {
  return (
    <section className="flex justify-center px-4 py-12">
      <Card className="max-w-2xl w-full bg-card border-border shadow-lg">
        <CardContent className="flex flex-col items-center gap-6 p-8 md:p-12 text-center">
          <div className="flex items-center gap-2">
            <Heart className="h-5 w-5 fill-primary text-primary" />
            <span className="text-sm font-medium uppercase tracking-widest text-muted-foreground">
              A Love Note
            </span>
            <Heart className="h-5 w-5 fill-primary text-primary" />
          </div>
          <p className="text-lg md:text-xl leading-relaxed text-card-foreground">
            Every moment with you feels like a dream I never want to wake up from.
            Your smile is my sunshine, your laugh is my favorite melody, and your
            love is the greatest gift I have ever known. Thank you for being you,
            for choosing us, and for making every ordinary day feel extraordinary.
          </p>
          <p className="font-serif text-2xl md:text-3xl text-primary">
            {"I love you, always & forever."}
          </p>
        </CardContent>
      </Card>
    </section>
  )
}
