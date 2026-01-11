import Link from "next/link"
import { ArrowLeft, Briefcase, Users, Target, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import Header from "@/components/header"
import Footer from "@/components/footer"

export default function CareersPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <div className="pt-20">
        {/* Hero Section */}
        <section className="py-16 md:py-24 bg-secondary">
          <div className="container mx-auto px-6">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8"
            >
              <ArrowLeft className="h-4 w-4" />
              <span className="text-sm">홈으로 돌아가기</span>
            </Link>
            <div className="max-w-3xl">
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-light text-secondary-foreground leading-tight text-balance mb-6">
                채용정보
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                MAISON ÉLÉGANCE와 함께 성장할 인재를 찾고 있습니다.
              </p>
            </div>
          </div>
        </section>

        {/* Job Opening Section */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto">
              <div className="mb-12">
                <p className="text-sm tracking-widest text-accent mb-4">CAREERS</p>
                <h2 className="text-3xl md:text-4xl font-light text-foreground mb-6">채용 공고</h2>
              </div>

              {/* MD Position Card */}
              <div className="bg-card border border-border p-8 md:p-12 mb-8">
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                    <Briefcase className="h-6 w-6 text-accent" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl md:text-3xl font-light text-card-foreground mb-2">MD (Merchandiser)</h3>
                    <p className="text-muted-foreground">상품 기획 및 매출 관리</p>
                  </div>
                </div>

                <div className="space-y-8 mt-8">
                  {/* Job Description */}
                  <div>
                    <h4 className="text-lg font-medium text-card-foreground mb-4 flex items-center gap-2">
                      <Target className="h-5 w-5 text-accent" />
                      주요 업무
                    </h4>
                    <ul className="space-y-3 text-muted-foreground">
                      <li className="flex items-start gap-3">
                        <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                        <span>패션 트렌드 분석 및 시장 조사</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                        <span>상품 기획 및 라인업 구성</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                        <span>바잉 및 상품 발주 관리</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                        <span>재고 관리 및 매출 최적화</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                        <span>브랜드 파트너십 관리</span>
                      </li>
                    </ul>
                  </div>

                  {/* Qualifications */}
                  <div>
                    <h4 className="text-lg font-medium text-card-foreground mb-4 flex items-center gap-2">
                      <Users className="h-5 w-5 text-accent" />
                      자격 요건
                    </h4>
                    <ul className="space-y-3 text-muted-foreground">
                      <li className="flex items-start gap-3">
                        <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                        <span>패션/의류 MD 경력 3년 이상</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                        <span>트렌드 분석 및 상품 기획 역량</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                        <span>데이터 분석 및 Excel 활용 능력</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                        <span>협상력 및 커뮤니케이션 능력</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                        <span>패션에 대한 열정과 감각</span>
                      </li>
                    </ul>
                  </div>

                  {/* Preferred Qualifications */}
                  <div>
                    <h4 className="text-lg font-medium text-card-foreground mb-4">우대 사항</h4>
                    <ul className="space-y-3 text-muted-foreground">
                      <li className="flex items-start gap-3">
                        <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                        <span>럭셔리 브랜드 MD 경험</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                        <span>해외 바잉 경험</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                        <span>영어 회화 능력</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                        <span>ERP 시스템 활용 경험</span>
                      </li>
                    </ul>
                  </div>

                  {/* Benefits */}
                  <div className="pt-6 border-t border-border">
                    <h4 className="text-lg font-medium text-card-foreground mb-4">근무 조건 및 혜택</h4>
                    <ul className="space-y-3 text-muted-foreground">
                      <li className="flex items-start gap-3">
                        <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                        <span>정규직 (수습 3개월)</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                        <span>근무지: 서울 강남구 압구정로</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                        <span>4대 보험, 퇴직금</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                        <span>연차 및 경조사 휴가</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                        <span>직원 할인 혜택</span>
                      </li>
                    </ul>
                  </div>

                  {/* Application */}
                  <div className="pt-6 border-t border-border">
                    <p className="text-muted-foreground mb-6">
                      지원서는 이메일로 접수해주세요. 이력서와 자기소개서를 첨부해 주시기 바랍니다.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4">
                      <Button
                        size="lg"
                        className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 text-sm tracking-widest"
                        asChild
                      >
                        <a href="mailto:careers@maisonelegance.kr?subject=MD 채용 지원">
                          지원하기
                        </a>
                      </Button>
                      <Button
                        variant="outline"
                        size="lg"
                        className="border-foreground text-foreground hover:bg-foreground hover:text-background px-8 py-6 text-sm tracking-widest bg-transparent"
                        asChild
                      >
                        <a href="mailto:careers@maisonelegance.kr">
                          문의하기
                        </a>
                      </Button>
                    </div>
                    <p className="text-sm text-muted-foreground mt-4">
                      이메일: careers@maisonelegance.kr
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </main>
  )
}
