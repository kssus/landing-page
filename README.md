# 풍무 해링턴 플레이스 랜딩페이지

Next.js App Router 기반의 풍무 해링턴 플레이스 랜딩페이지입니다.

## 페이지 구성

| 메뉴 | 섹션 ID | 내용 |
|------|---------|------|
| Home | `#home` | 메인 비주얼 및 팝업 |
| About | `#about` | 투시도 이미지 슬라이드 |
| Skills | `#skills` | 프리미엄 메리트 분석 |
| Mywork | `#mywork` | 단지 조경 계획 |
| Testimonials | `#testimonials` | 평면도 슬라이더 |
| Appendix | `#appendix` | 입지 안내 |
| Contact | `#contact` | 연락처 및 문의 |

## 시작하기

```bash
# 의존성 설치
npm install

# 개발 서버 실행
npm run dev

# 프로덕션 빌드
npm run build
npm start
```

브라우저에서 [http://localhost:3000](http://localhost:3000)으로 접속하세요.

## 이미지 파일

기존 `img/` 폴더의 이미지를 `public/img/`로 복사해 두어야 합니다.

```bash
# Windows PowerShell
Copy-Item -Path "img" -Destination "public\img" -Recurse
```

## 프로젝트 구조

```
app/
  layout.js          # 루트 레이아웃
  page.js            # 메인 페이지
  globals.css        # 전역 스타일
components/
  Navbar.js          # 네비게이션 (스크롤 투 섹션)
  HomeSection.js     # Home 섹션
  AboutSection.js    # About 섹션 (투시도 페이드)
  SkillsSection.js   # Skills 섹션
  MyworkSection.js   # Mywork 섹션
  TestimonialsSection.js  # Testimonials 섹션 (평면도 슬라이더)
  AppendixSection.js # Appendix 섹션
  ContactSection.js  # Contact 섹션
lib/
  navItems.js        # 네비게이션 메뉴 설정
public/
  img/               # 정적 이미지 에셋
```

## 기존 파일

- `index.html`, `main.js`, `style.css` — 기존 바닐라 JS 버전 (참고용)
