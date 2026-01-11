import { Leaf, Heart, Sparkles, Shield } from "lucide-react"

const values = [
  {
    icon: Leaf,
    title: "지속 가능성",
    description: "환경을 생각하는 소재 선택과 생산 과정으로 지속 가능한 패션을 실현합니다.",
  },
  {
    icon: Heart,
    title: "장인 정신",
    description: "숙련된 장인들이 한 땀 한 땀 정성을 담아 최상의 품질을 만들어냅니다.",
  },
  {
    icon: Sparkles,
    title: "혁신적 디자인",
    description: "트렌드를 넘어 시대를 초월하는 클래식한 디자인을 추구합니다.",
  },
  {
    icon: Shield,
    title: "고객 만족",
    description: "모든 고객에게 특별한 경험과 최상의 서비스를 제공합니다.",
  },
]

export default function ValuesSection() {
  return (
    <section id="values" className="py-24 md:py-32 bg-primary text-primary-foreground">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-sm tracking-widest text-accent mb-4">OUR VALUES</p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-balance">우리가 추구하는 가치</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => (
            <div
              key={index}
              className="text-center p-6 border border-primary-foreground/20 hover:border-accent transition-colors duration-300"
            >
              <div className="w-16 h-16 mx-auto mb-6 rounded-full border border-primary-foreground/30 flex items-center justify-center">
                <value.icon className="h-7 w-7" />
              </div>
              <h3 className="text-xl font-medium mb-4">{value.title}</h3>
              <p className="text-primary-foreground/70 text-sm leading-relaxed">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
