package com.flowertea.shop.domain.payment.controller;

import com.flowertea.shop.domain.payment.dto.*;
import com.flowertea.shop.domain.payment.service.PaymentService;
import com.flowertea.shop.global.security.AuthUser;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/payment")
@RequiredArgsConstructor
public class PaymentController {

    private final PaymentService paymentService;

    @PostMapping("/ready")
    public PaymentReadyResponse ready(@AuthUser String uid, @RequestBody PaymentReadyRequest request) {
        return paymentService.ready(uid, request);
    }

    @PostMapping("/approve")
    public PaymentApproveResponse approve(@AuthUser String uid, @RequestBody PaymentApproveRequest request) {
        return paymentService.approve(uid, request);
    }
}
