# MAISON ÉLÉGANCE

프리미엄 패션 브랜드 웹사이트 - 시대를 초월하는 우아함을 추구하는 Next.js 기반 웹 애플리케이션

## 프로젝트 소개

MAISON ÉLÉGANCE는 세련된 디자인과 최상의 품질로 일상에 특별함을 더하는 프리미엄 패션 브랜드 웹사이트입니다.

## 기술 스택

- **Next.js 16.0.10** - React 프레임워크
- **TypeScript** - 타입 안정성
- **Tailwind CSS 4.1.9** - 유틸리티 기반 CSS
- **Radix UI** - 접근성 기반 UI 컴포넌트
- **Lucide React** - 아이콘 라이브러리
- **Vercel Analytics** - 웹 분석

## 시작하기

### 필수 요구사항

- Node.js 18.x 이상
- npm 또는 yarn

### 설치 및 실행

```bash
# 의존성 설치
npm install

# 개발 서버 실행
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 확인하세요.

### 빌드

```bash
# 프로덕션 빌드
npm run build

# 프로덕션 서버 실행
npm start
```

## 프로젝트 구조

```
my-app/
├── app/                    # Next.js App Router
│   ├── careers/           # 채용정보 페이지
│   ├── layout.tsx         # 루트 레이아웃
│   └── page.tsx           # 메인 홈페이지
├── components/            # 재사용 가능한 컴포넌트
│   ├── about-section.tsx
│   ├── collection-section.tsx
│   ├── footer.tsx
│   ├── header.tsx
│   ├── hero-section.tsx
│   ├── testimonial-section.tsx
│   ├── values-section.tsx
│   └── ui/               # UI 컴포넌트
└── public/                # 정적 파일
```

## 주요 기능

- ✅ 반응형 디자인 (모바일/태블릿/데스크톱)
- ✅ Hero 섹션 및 브랜드 스토리
- ✅ 컬렉션 갤러리
- ✅ 고객 후기 캐러셀
- ✅ 채용정보 페이지
- ✅ Unsplash 이미지 통합

## 배포

이 프로젝트는 [Vercel](https://vercel.com)에서 쉽게 배포할 수 있습니다.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/datacool/maison-elegance)

## 라이선스

이 프로젝트는 개인 프로젝트입니다.
