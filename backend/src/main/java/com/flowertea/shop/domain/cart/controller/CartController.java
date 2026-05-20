package com.flowertea.shop.domain.cart.controller;

import com.flowertea.shop.domain.cart.model.CartItem;
import com.flowertea.shop.domain.cart.service.CartService;
import com.flowertea.shop.global.security.AuthUser;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/cart")
@RequiredArgsConstructor
public class CartController {

    private final CartService cartService;

    @GetMapping
    public List<CartItem> getCartItems(@AuthUser String uid) {
        return cartService.getCartItems(uid);
    }

    @PostMapping
    public String addToCart(@AuthUser String uid, @RequestBody CartItem item) {
        return cartService.addToCart(uid, item);
    }

    @PutMapping("/{id}")
    public void updateQuantity(@AuthUser String uid, @PathVariable String id, @RequestBody Map<String, Integer> body) {
        int quantity = body.get("quantity");
        cartService.updateQuantity(uid, id, quantity);
    }

    @DeleteMapping("/{id}")
    public void removeCartItem(@AuthUser String uid, @PathVariable String id) {
        cartService.removeCartItem(uid, id);
    }
}
