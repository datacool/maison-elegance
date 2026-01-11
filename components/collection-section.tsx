import Image from "next/image"
import { ArrowUpRight } from "lucide-react"

const collections = [
  {
    title: "WOMEN'S",
    subtitle: "여성 컬렉션",
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600&h=750&fit=crop",
    products: "120+ Products",
  },
  {
    title: "MEN'S",
    subtitle: "남성 컬렉션",
    image: "https://images.unsplash.com/photo-1516914943479-89db7d9ae7f2?w=600&h=750&fit=crop",
    products: "85+ Products",
  },
  {
    title: "ACCESSORIES",
    subtitle: "액세서리",
    image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=600&h=750&fit=crop",
    products: "60+ Products",
  },
]

export default function CollectionSection() {
  return (
    <section id="collection" className="py-24 md:py-32">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-sm tracking-widest text-accent mb-4">DISCOVER</p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-foreground text-balance">Our Collections</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {collections.map((collection, index) => (
            <div key={index} className="group relative overflow-hidden cursor-pointer">
              <div className="aspect-[4/5] overflow-hidden bg-secondary/20">
                <Image
                  src={collection.image}
                  alt={collection.subtitle}
                  width={600}
                  height={750}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              {/* Overlay */}
              <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/20 transition-colors duration-500" />

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-foreground/80 to-transparent">
                <p className="text-xs tracking-widest text-background/70 mb-2">{collection.products}</p>
                <div className="flex items-end justify-between">
                  <div>
                    <h3 className="text-2xl font-light text-background tracking-wider">{collection.title}</h3>
                    <p className="text-sm text-background/70">{collection.subtitle}</p>
                  </div>
                  <div className="w-10 h-10 rounded-full border border-background/50 flex items-center justify-center group-hover:bg-background group-hover:text-foreground transition-all duration-300">
                    <ArrowUpRight className="h-4 w-4 text-background group-hover:text-foreground" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
