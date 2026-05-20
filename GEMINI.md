# 프로젝트: 미정
## 프로젝트 요약
꽃차 상품 구매 쇼핑몰 웹, 로그인/회원가입, 꽃차 조회, 장바구니 추가, 수정, 삭제 기능을 제공하며 카카오페이 결제까지 제공하는 제품
## 기술 스택
- Spring Boot 4.0.6, Java 17, Google Cloud Firestore SDK
- React 19.2.6, TypeScript, styled-components, zustand
- Firebase Firestore, Firebase Authentication
## 핵심 규칙
- 변수명은 명확한 영어 단어 사용(축약 금지) 
- 한 함수는 하나의 기능만 담당
- 프론트엔드/백엔드 파일 구조 트리 유지
- 모든 백엔드의 api 경로는 '/api'로 통합 관리한다.
- 프론트엔드가 Firebase Auth를 통해 획득한 JWT 토큰을 API 요청 헤더(`Authorization: Bearer <TOKEN>`)에 담아 보내면, 백엔드가 이를 검증하여 사용자 식별을 진행한다.
## 프로젝트 구조
### [Backend] Spring Boot 파일 구조
src/main/java/com/flowertea/shop
├── FlowertTeaApplication.java
├── global
│   ├── config
│   │   ├── FirebaseConfig.java         # Firebase Admin SDK 초기화 설정
│   │   └── WebConfig.java              # CORS 및 인터셉터 설정
│   ├── security
│   │   └── AuthenticationFilter.java   # Firebase Token 검증 필터
│   └── exception
│       └── GlobalExceptionHandler.java
├── domain
│   ├── product # 꽃차 상품 도메인
│   │   ├── controller
│   │   │   └── ProductController.java
│   │   ├── service
│   │   │   └── ProductService.java
│   │   └── model
│   │       └── Product.java
│   ├── cart # 장바구니 도메인
│   │   ├── controller
│   │   │   └── CartController.java
│   │   ├── service
│   │   │   └── CartService.java
│   │   └── model
│   │       └── CartItem.java
│   └── payment # 결제 도메인
│       ├── controller
│       │   └── PaymentController.java
│       ├── service
│       │   └── PaymentService.java
│       └── dto
│           ├── PaymentReadyRequest.java
│           └── PaymentReadyResponse.java
└── resources
    └── firebase-service-account.json   # 비공개 서명 키 (Git 제외)

### [Frontend] React + TypeScript 파일 구조
src
├── main.tsx
├── App.tsx
├── firebase.ts                         # Firebase Client SDK 초기화 및 Auth 설정
├── api
│   └── axiosInstance.ts                # Interceptor를 통해 Auth 토큰 자동 주입
├── assets
│   └── styles
│       └── GlobalStyle.ts              # 전체 스타일 및 테마 정의
├── components                          # 공통 재사용 컴포넌트
│   ├── common
│   │   ├── Button.tsx
│   │   └── Header.tsx
│   └── product
│       └── ProductCard.tsx
├── hooks                               # 커스텀 훅 (API 통신 및 로직 분리)
│   ├── useAuthentication.ts
│   ├── useCart.ts
│   └── useProduct.ts
├── pages                               # 라우팅 페이지 단위 컴포넌트
│   ├── LoginPage.tsx
│   ├── SignUpPage.tsx
│   ├── ProductListPage.tsx
│   └── CartPage.tsx
├── store                               # Zustand 전역 상태 관리
│   ├── useAuthStore.ts
│   └── useCartStore.ts
└── types                               # TypeScript 인터페이스 정의
    └── index.ts