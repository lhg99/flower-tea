package com.flowertea.shop.domain.product.service;

import com.flowertea.shop.domain.product.model.Product;
import com.google.api.core.ApiFuture;
import com.google.cloud.firestore.Firestore;
import com.google.cloud.firestore.QueryDocumentSnapshot;
import com.google.cloud.firestore.QuerySnapshot;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import javax.annotation.PostConstruct;
import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.ExecutionException;

@Service
@RequiredArgsConstructor
@Slf4j
public class ProductService {

    private final Firestore firestore;
    private static final String COLLECTION_NAME = "products";

    public List<Product> getAllProducts() {
        List<Product> products = new ArrayList<>();
        ApiFuture<QuerySnapshot> future = firestore.collection(COLLECTION_NAME).get();
        try {
            List<QueryDocumentSnapshot> documents = future.get().getDocuments();
            for (QueryDocumentSnapshot document : documents) {
                Product product = document.toObject(Product.class);
                product.setId(document.getId());
                
                // Firestore에 imageUrl 필드로 저장되어 있을 경우를 위한 하이브리드 매핑
                if (product.getImage() == null && document.contains("imageUrl")) {
                    product.setImage(document.getString("imageUrl"));
                }
                
                products.add(product);
            }
        } catch (InterruptedException | ExecutionException e) {
            log.error("Error getting products from Firestore", e);
        }
        return products;
    }

    @PostConstruct
    public void initData() {
        try {
            ApiFuture<QuerySnapshot> future = firestore.collection(COLLECTION_NAME).get();
            if (future.get().isEmpty()) {
                log.info("Initializing sample flower tea data...");
                List<Product> sampleProducts = List.of(
                        Product.builder().name("국화차").description("심신 안정과 눈 건강에 좋은 은은한 향의 국화차").price(12000).image("https://images.unsplash.com/photo-1558191053-c03db2757e3d?q=80&w=500").build(),
                        Product.builder().name("장미꽃차").description("비타민 C가 풍부하고 피부 미용에 도움을 주는 화사한 장미꽃차").price(15000).image("https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=500").build(),
                        Product.builder().name("목련꽃차").description("비염 완화와 호흡기 건강에 효과적인 매력적인 향의 목련꽃차").price(18000).image("https://images.unsplash.com/photo-1502741338009-cac2772e18bc?q=80&w=500").build(),
                        Product.builder().name("메리골드차").description("루테인이 함유되어 눈 피로 회복에 탁월한 황금빛 메리골드차").price(13000).image("https://images.unsplash.com/photo-1508717272800-9fff97da7e8f?q=80&w=500").build(),
                        Product.builder().name("도라지꽃차").description("기관지 보호와 목 관리에 좋은 보랏빛 도라지꽃차").price(14000).image("https://images.unsplash.com/photo-1490750967868-88aa4486c946?q=80&w=500").build()
                );

                for (Product p : sampleProducts) {
                    firestore.collection(COLLECTION_NAME).add(p);
                }
                log.info("Sample data initialization completed.");
            }
        } catch (Exception e) {
            log.error("Failed to initialize sample data", e);
        }
    }
}
