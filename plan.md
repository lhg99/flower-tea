# 꽃차 쇼핑몰 개발 계획 (60분 프로토타입)

## 1. 단계별 개발 계획

### 1단계: 환경 설정 및 기초 인프라 (완료)
- [x] 백엔드/프론트엔드 폴더 구조 생성
- [x] 백엔드: Gradle 설정 및 Firebase Admin SDK 초기화 코드 작성
- [x] 프론트엔드: Vite + React + TypeScript 초기화 및 라이브러리 설치
- [x] 프론트엔드: Firebase Client SDK 및 Axios 인스턴스 설정

### 2단계: 인증 및 사용자 관리 (완료)
- [x] **프론트엔드:** 
  - [x] Firebase Auth를 활용한 로그인/회원가입 페이지 UI 구현
  - [x] `useAuthentication` 커스텀 훅 및 `useAuthStore` 연동
- [x] **백엔드:** 
  - [x] `AuthenticationFilter`를 통한 JWT 토큰 검증 및 사용자 식별 로직 확인

### 3단계: 상품 목록 조회 (완료)
- [x] **데이터베이스:** Firestore에 샘플 꽃차 데이터 업로드 (Service `@PostConstruct` 활용)
- [x] **백엔드:** 
  - [x] `ProductController` 및 `ProductService` 구현 (Firestore 연동)
  - [x] `GET /api/products` API 완성
- [x] **프론트엔드:** 
  - [x] `ProductCard` 컴포넌트 및 `ProductListPage` UI 구현
  - [x] `useProduct` 커스텀 훅을 통한 API 통신

### 4단계: 장바구니 기능 (완료)
- [x] **백엔드:** 
  - [x] `CartController`, `CartService`, `CartItem` 모델 구현
  - [x] API 구현: 목록 조회(GET), 추가(POST), 수정(PUT), 삭제(DELETE)
- [x] **프론트엔드:** 
  - [x] `CartPage` UI 구현 및 `useCartStore` 상태 관리 (로컬 스토리지 유지)
  - [x] 장바구니 담기, 수량 변경, 삭제 기능 연동

### 5단계: 결제 기능 - 카카오페이 (완료)
- [x] **백엔드:** 
  - [x] `PaymentController`, `PaymentService` 구현
  - [x] 카카오페이 결제 준비(Ready) 및 승인(Approve) Mock 로직 작성
- [x] **프론트엔드:** 
  - [x] 결제하기 버튼 클릭 시 백엔드 API 호출 및 결제 창 연동

### 6단계: 최종 점검 및 UI 폴리싱 (완료)
- [x] 전체 흐름(회원가입 -> 상품 조회 -> 장바구니 -> 결제) 테스트 및 검증
- [x] styled-components를 활용한 디자인 디테일 적용 (v0.app 디자인 기반)
- [x] **프론트엔드 점검:**
  - [x] 결제 결과 페이지(성공/실패/취소) 구현 및 장바구니 초기화 로직 추가
  - [x] 토스트(Toast) 알림 시스템 구현 (상품 추가 피드백 등)
  - [x] 프로필 페이지 및 전반적인 내비게이션 흐름 보완
- [x] 비기능 요구사항(반응형, 브라우저 호환성) 확인 및 최적화

---

## 2. 핵심 API 리스트
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| GET | `/api/products` | 꽃차 목록 조회 |
| GET | `/api/cart` | 현재 사용자의 장바구니 조회 |
| POST | `/api/cart` | 장바구니 상품 추가 |
| PUT | `/api/cart/{id}` | 장바구니 수량 수정 |
| DELETE | `/api/cart/{id}` | 장바구니 상품 삭제 |
| POST | `/api/payment` | 카카오페이 결제 요청 |

---

## 3. 기술적 주의사항
- **보안:** 모든 `/api` 요청은 헤더에 `Authorization: Bearer <TOKEN>` 필수.
- **데이터:** Firestore 문서는 사용자 UID를 기준으로 데이터 격리.
- **디자인:** `styled-components`를 사용하여 직관적이고 깔끔한 UI 유지.
