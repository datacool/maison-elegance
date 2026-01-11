import Image from "next/image"

export default function AboutSection() {
  return (
    <section id="about" className="py-24 md:py-32 bg-secondary">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div>
            <p className="text-sm tracking-widest text-accent mb-4">OUR STORY</p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-secondary-foreground leading-tight text-balance">
              패션의 본질을
              <br />
              <span className="italic font-medium">재정의하다</span>
            </h2>

            <div className="mt-10 space-y-6 text-muted-foreground leading-relaxed">
              <p>
                2010년 서울에서 시작된 MAISON ÉLÉGANCE는 한국의 미적 감각과 유럽의 클래식한 우아함을 융합한
                브랜드입니다.
              </p>
              <p>우리는 단순히 옷을 만드는 것이 아닌, 착용하는 이의 자신감과 품격을 높이는 경험을 디자인합니다.</p>
            </div>

            {/* Stats */}
            <div className="mt-12 grid grid-cols-3 gap-8">
              <div>
                <p className="text-4xl font-light text-secondary-foreground">15+</p>
                <p className="text-sm text-muted-foreground mt-2">Years of Excellence</p>
              </div>
              <div>
                <p className="text-4xl font-light text-secondary-foreground">50K+</p>
                <p className="text-sm text-muted-foreground mt-2">Happy Customers</p>
              </div>
              <div>
                <p className="text-4xl font-light text-secondary-foreground">12</p>
                <p className="text-sm text-muted-foreground mt-2">Global Stores</p>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative">
            <div className="aspect-[4/5] overflow-hidden bg-secondary/20">
              <Image
                src="https://images.unsplash.com/photo-1469334031218-e382a71b716b"
                alt="MAISON ÉLÉGANCE 아틀리에"
                width={800}
                height={1000}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 md:-bottom-10 md:-left-10 w-32 h-32 md:w-48 md:h-48 bg-accent flex items-center justify-center">
              <p className="text-accent-foreground text-center text-sm md:text-base font-medium">
                Since
                <br />
                <span className="text-2xl md:text-4xl font-light">2010</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
