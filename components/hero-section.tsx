import Image from "next/image"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-light tracking-tight text-foreground leading-tight text-balance">
            시대를 초월하는
            <br />
            <span className="italic font-medium">우아함의 정수</span>
          </h1>

          <p className="mt-8 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed text-pretty">
            MAISON ÉLÉGANCE는 세련된 디자인과 최상의 품질로 당신의 일상에 특별함을 더합니다.
          </p>

          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-6">
            <Button
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 text-sm tracking-widest"
            >
              컬렉션 보기
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-foreground text-foreground hover:bg-foreground hover:text-background px-8 py-6 text-sm tracking-widest bg-transparent"
            >
              브랜드 스토리
            </Button>
          </div>
        </div>

        {/* Hero Image */}
        <div className="mt-16 relative">
          <div className="aspect-[16/9] md:aspect-[21/9] overflow-hidden bg-secondary/20">
            <Image
              src="https://images.unsplash.com/photo-1441986300917-64674bd600d8"
              alt="MAISON ÉLÉGANCE 컬렉션"
              width={1920}
              height={1080}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Floating Cards */}
          <div className="absolute bottom-6 left-6 md:bottom-10 md:left-10 bg-card/95 backdrop-blur-sm p-4 md:p-6 max-w-xs">
            <p className="text-xs tracking-widest text-muted-foreground mb-2">NEW ARRIVAL</p>
            <p className="text-lg font-medium text-card-foreground">2025 S/S Collection</p>
          </div>
        </div>
      </div>
    </section>
  )
}
