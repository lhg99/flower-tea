package com.flowertea.shop.domain.cart.service;

import com.flowertea.shop.domain.cart.model.CartItem;
import com.google.api.core.ApiFuture;
import com.google.cloud.firestore.*;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.ExecutionException;

@Service
@RequiredArgsConstructor
@Slf4j
public class CartService {

    private final Firestore firestore;
    private static final String USERS_COLLECTION = "users";
    private static final String CART_COLLECTION = "cart";

    public List<CartItem> getCartItems(String uid) {
        List<CartItem> cartItems = new ArrayList<>();
        CollectionReference cartRef = firestore.collection(USERS_COLLECTION).document(uid).collection(CART_COLLECTION);
        ApiFuture<QuerySnapshot> future = cartRef.get();

        try {
            List<QueryDocumentSnapshot> documents = future.get().getDocuments();
            for (QueryDocumentSnapshot document : documents) {
                CartItem item = document.toObject(CartItem.class);
                item.setId(document.getId());
                cartItems.add(item);
            }
        } catch (InterruptedException | ExecutionException e) {
            log.error("Error getting cart items", e);
        }
        return cartItems;
    }

    public String addToCart(String uid, CartItem item) {
        CollectionReference cartRef = firestore.collection(USERS_COLLECTION).document(uid).collection(CART_COLLECTION);
        
        // Check if item already exists
        ApiFuture<QuerySnapshot> future = cartRef.whereEqualTo("productId", item.getProductId()).get();
        try {
            List<QueryDocumentSnapshot> documents = future.get().getDocuments();
            if (!documents.isEmpty()) {
                // Update existing item quantity
                DocumentSnapshot existingDoc = documents.get(0);
                int newQuantity = existingDoc.getLong("quantity").intValue() + item.getQuantity();
                cartRef.document(existingDoc.getId()).update("quantity", newQuantity);
                return existingDoc.getId();
            } else {
                // Add new item
                ApiFuture<DocumentReference> result = cartRef.add(item);
                return result.get().getId();
            }
        } catch (InterruptedException | ExecutionException e) {
            log.error("Error adding to cart", e);
            throw new RuntimeException("Failed to add to cart");
        }
    }

    public void updateQuantity(String uid, String cartItemId, int quantity) {
        DocumentReference itemRef = firestore.collection(USERS_COLLECTION).document(uid)
                .collection(CART_COLLECTION).document(cartItemId);
        itemRef.update("quantity", quantity);
    }

    public void removeCartItem(String uid, String cartItemId) {
        DocumentReference itemRef = firestore.collection(USERS_COLLECTION).document(uid)
                .collection(CART_COLLECTION).document(cartItemId);
        itemRef.delete();
    }
}
