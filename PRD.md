# 제품명 미정
## 개요
사용자가 로그인하여 꽃차 리스트를 조회할 수 있고 장바구니에 추가, 수정, 삭제할 수 있는 웹 기반 쇼핑몰 입니다.
## 목표
1) AI 터미널 도구(Gemini CLI)를 활용한 풀스택 개발 학습
2) 60분 이내 프로토타입 제작
3) 프론트엔드-백엔드-API 구조를 이 프로젝트로 경험
## 대상 사용자
꽃차를 구매하고 싶어하는 개인 사용자
## 핵심기능(MVP)
1) 꽃차 리스트 조회
2) 장바구니에 상품 추가
3) 카카오페이로 구매
4) 장바구니 목록 삭제
5) 로그인, 회원가입
## 기술 스택
1) 백엔드: Spring Boot
2) 프론트엔드: React, TypeScript, styled-components, Zustand(전역상태 관리가 필요하면 사용)
3) 저장 방식: Firebase Firestore
## 비기능 요구 사항
1) 직관적인 UI 구성
2) 최신 웹 브라우저에서 정상 동작
## API 설계
1) GET /api/products: 꽃차 목록 조회
2) GET /api/cart: 장바구니 목록 조회
3) POST /api/cart: 장바구니에 상품 추가
4) PUT /api/cart/{id}: 장바구니 상품 수량 수정
5) DELETE /api/cart/{id}: 장바구니 상품 삭제
6) POST /api/payment: 카카오페이 결제