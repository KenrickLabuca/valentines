import { Heart, Mail } from "lucide-react"

export function ValentineFooter() {
  return (
    <footer className="flex flex-col items-center gap-3 py-12 px-4 text-center border-t border-border">
      <div className="flex items-center gap-2 text-muted-foreground">
        <span>Made with</span>
        <Heart className="h-4 w-4 fill-primary text-primary" />
        <span>love</span>
        <Mail className="h-4 w-4 text-primary" />
      </div>
      <p className="text-sm text-muted-foreground">
        {"For someone truly special"}
      </p>
    </footer>
  )
}
