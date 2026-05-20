package com.flowertea.shop.domain.payment.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class PaymentApproveResponse {
    private String aid;
    private String tid;
    private String itemName;
    private int totalAmount;
    private String approvedAt;
}
