"use client"

import Image from "next/image"
import { useState } from "react"
import { ChevronLeft, ChevronRight, Quote } from "lucide-react"
import { Button } from "@/components/ui/button"

const testimonials = [
  {
    quote: "MAISON ÉLÉGANCE의 옷을 입으면 자연스럽게 자신감이 생깁니다. 품질과 디자인 모두 최고입니다.",
    author: "김서연",
    role: "패션 에디터",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=64&h=64&fit=crop&crop=faces",
  },
  {
    quote: "세련되면서도 편안한 착용감. 비즈니스 미팅부터 일상까지 완벽하게 소화할 수 있어요.",
    author: "이준혁",
    role: "기업 CEO",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=64&h=64&fit=crop&crop=faces",
  },
  {
    quote: "지속 가능한 패션을 추구하면서도 이렇게 아름다운 디자인을 만들어내다니, 정말 감탄했습니다.",
    author: "박민지",
    role: "환경 활동가",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=64&h=64&fit=crop&crop=faces",
  },
]

export default function TestimonialSection() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section className="py-24 md:py-32 bg-secondary">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <p className="text-sm tracking-widest text-accent mb-4">TESTIMONIALS</p>
          <h2 className="text-4xl md:text-5xl font-light text-secondary-foreground text-balance">고객의 이야기</h2>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative bg-card p-8 md:p-12">
            <Quote className="h-12 w-12 text-accent/30 absolute top-8 left-8" />

            <div className="text-center pt-8">
              <p className="text-xl md:text-2xl font-light text-card-foreground leading-relaxed mb-8">
                {`"${testimonials[currentIndex].quote}"`}
              </p>

              <div className="flex items-center justify-center gap-4">
                <div className="relative w-16 h-16 rounded-full overflow-hidden bg-secondary/20">
                  <Image
                    src={testimonials[currentIndex].image}
                    alt={testimonials[currentIndex].author}
                    width={64}
                    height={64}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="text-left">
                  <p className="font-medium text-card-foreground">{testimonials[currentIndex].author}</p>
                  <p className="text-sm text-muted-foreground">{testimonials[currentIndex].role}</p>
                </div>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-center gap-4 mt-10">
              <Button
                variant="outline"
                size="icon"
                onClick={prevTestimonial}
                className="rounded-full border-foreground/20 text-foreground hover:bg-foreground hover:text-background bg-transparent"
              >
                <ChevronLeft className="h-5 w-5" />
              </Button>

              <div className="flex gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`w-2 h-2 rounded-full transition-colors ${
                      index === currentIndex ? "bg-accent" : "bg-foreground/20"
                    }`}
                  />
                ))}
              </div>

              <Button
                variant="outline"
                size="icon"
                onClick={nextTestimonial}
                className="rounded-full border-foreground/20 text-foreground hover:bg-foreground hover:text-background bg-transparent"
              >
                <ChevronRight className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
