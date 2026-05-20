package com.flowertea.shop.domain.payment.service;

import com.flowertea.shop.domain.cart.model.CartItem;
import com.flowertea.shop.domain.cart.service.CartService;
import com.flowertea.shop.domain.payment.dto.*;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
@Slf4j
public class PaymentService {

    private final CartService cartService;

    /**
     * 카카오페이 결제 준비 (Mock)
     */
    public PaymentReadyResponse ready(String uid, PaymentReadyRequest request) {
        List<CartItem> cartItems = cartService.getCartItems(uid);
        
        if (cartItems.isEmpty()) {
            throw new RuntimeException("장바구니가 비어 있습니다.");
        }

        // 백엔드에서 실제 금액 계산 (보안 강화)
        int calculatedTotalAmount = cartItems.stream()
                .mapToInt(item -> item.getPrice() * item.getQuantity())
                .sum();
        
        // 배송비 계산 (예: 50,000원 미만 시 3,000원)
        int shippingFee = calculatedTotalAmount >= 50000 ? 0 : 3000;
        calculatedTotalAmount += shippingFee;

        String itemName = cartItems.size() > 1 
                ? cartItems.get(0).getProductName() + " 외 " + (cartItems.size() - 1) + "건"
                : cartItems.get(0).getProductName();

        log.info("Payment ready request processed, calculated amount: {}", calculatedTotalAmount);
        
        // Mock TID 생성
        String tid = "T" + UUID.randomUUID().toString().substring(0, 10).toUpperCase();
        
        // 실제 연동 시에는 카카오페이 API를 호출하여 아래 정보를 받아옴
        return PaymentReadyResponse.builder()
                .tid(tid)
                .nextRedirectPcUrl("http://localhost:5173/payment/success?status=success&pg_token=mock_token&tid=" + tid)
                .createdAt(LocalDateTime.now().toString())
                .build();
    }

    /**
     * 카카오페이 결제 승인 (Mock)
     */
    public PaymentApproveResponse approve(String uid, PaymentApproveRequest request) {
        log.info("Payment approve request processed for tid: {}", request.getTid());
        
        // 실제 연동 시에는 카카오페이 API를 호출하여 최종 승인을 완료함
        return PaymentApproveResponse.builder()
                .aid("A" + UUID.randomUUID().toString().substring(0, 10).toUpperCase())
                .tid(request.getTid())
                .itemName("꽃차 외") // 실제로는 저장된 정보를 바탕으로 구성
                .totalAmount(0) // 실제로는 저장된 정보를 바탕으로 구성
                .approvedAt(LocalDateTime.now().toString())
                .build();
    }
}
