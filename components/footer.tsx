import Link from "next/link"
import { Instagram, Facebook, Youtube, Mail, MapPin, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export default function Footer() {
  return (
    <footer id="contact" className="bg-foreground text-background">
      {/* Newsletter Section */}
      <div className="border-b border-background/10">
        <div className="container mx-auto px-6 py-16">
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="text-3xl font-light mb-4">뉴스레터 구독</h3>
            <p className="text-background/70 mb-8">최신 컬렉션과 특별한 혜택을 가장 먼저 받아보세요.</p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Input
                type="email"
                placeholder="이메일 주소를 입력하세요"
                className="bg-background/10 border-background/20 text-background placeholder:text-background/50 flex-1"
              />
              <Button className="bg-accent text-accent-foreground hover:bg-accent/90 px-8">구독하기</Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <h4 className="text-2xl font-semibold tracking-wider mb-6">MAISON ÉLÉGANCE</h4>
            <p className="text-background/70 text-sm leading-relaxed mb-6">
              시대를 초월하는 우아함을 추구하는 프리미엄 패션 브랜드입니다.
            </p>
            <div className="flex gap-4">
              <Link
                href="#"
                className="w-10 h-10 rounded-full border border-background/30 flex items-center justify-center hover:bg-background hover:text-foreground transition-colors"
              >
                <Instagram className="h-4 w-4" />
              </Link>
              <Link
                href="#"
                className="w-10 h-10 rounded-full border border-background/30 flex items-center justify-center hover:bg-background hover:text-foreground transition-colors"
              >
                <Facebook className="h-4 w-4" />
              </Link>
              <Link
                href="#"
                className="w-10 h-10 rounded-full border border-background/30 flex items-center justify-center hover:bg-background hover:text-foreground transition-colors"
              >
                <Youtube className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h5 className="text-sm tracking-widest mb-6">QUICK LINKS</h5>
            <ul className="space-y-3">
              <li>
                <Link href="#" className="text-background/70 hover:text-background text-sm transition-colors">
                  New Arrivals
                </Link>
              </li>
              <li>
                <Link href="#" className="text-background/70 hover:text-background text-sm transition-colors">
                  Best Sellers
                </Link>
              </li>
              <li>
                <Link href="#" className="text-background/70 hover:text-background text-sm transition-colors">
                  Sale
                </Link>
              </li>
              <li>
                <Link href="#" className="text-background/70 hover:text-background text-sm transition-colors">
                  Lookbook
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h5 className="text-sm tracking-widest mb-6">CUSTOMER SERVICE</h5>
            <ul className="space-y-3">
              <li>
                <Link href="#" className="text-background/70 hover:text-background text-sm transition-colors">
                  배송 안내
                </Link>
              </li>
              <li>
                <Link href="#" className="text-background/70 hover:text-background text-sm transition-colors">
                  교환 및 반품
                </Link>
              </li>
              <li>
                <Link href="#" className="text-background/70 hover:text-background text-sm transition-colors">
                  사이즈 가이드
                </Link>
              </li>
              <li>
                <Link href="#" className="text-background/70 hover:text-background text-sm transition-colors">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h5 className="text-sm tracking-widest mb-6">CONTACT US</h5>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                <span className="text-background/70 text-sm">서울특별시 강남구 압구정로 123</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-accent shrink-0" />
                <span className="text-background/70 text-sm">02-1234-5678</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-accent shrink-0" />
                <span className="text-background/70 text-sm">contact@maisonelegance.kr</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-background/10">
        <div className="container mx-auto px-6 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-background/50 text-sm">© 2025 MAISON ÉLÉGANCE. All rights reserved.</p>
            <div className="flex gap-6">
              <Link href="#" className="text-background/50 hover:text-background text-sm transition-colors">
                개인정보처리방침
              </Link>
              <Link href="#" className="text-background/50 hover:text-background text-sm transition-colors">
                이용약관
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
