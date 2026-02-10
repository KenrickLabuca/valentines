import Image from "next/image"

const photos = [
  {
    src: "/images/valentine-1.jpg",
    alt: "A romantic sunset garden illustration",
    caption: "Our journey together",
  },
  {
    src: "/images/valentine-2.jpg",
    alt: "Intertwined hearts with flowers",
    caption: "Two hearts, one love",
  },
  {
    src: "/images/valentine-3.jpg",
    alt: "A love letter with rose petals",
    caption: "Words from the heart",
  },
]

export function PhotoSection() {
  return (
    <section className="px-4 py-12">
      <div className="mx-auto max-w-5xl">
        <h2 className="mb-8 text-center font-serif text-3xl md:text-4xl text-foreground">
          Our Memories
        </h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          {photos.map((photo) => (
            <div
              key={photo.src}
              className="group relative overflow-hidden rounded-lg border border-border bg-card shadow-md transition-transform duration-300 hover:scale-105 hover:shadow-xl"
            >
              <div className="aspect-[4/5] relative">
                <Image
                  src={photo.src || "/placeholder.svg"}
                  alt={photo.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  sizes="(max-width: 640px) 100vw, 33vw"
                />
              </div>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-foreground/70 to-transparent p-4">
                <p className="font-serif text-lg text-primary-foreground">
                  {photo.caption}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
