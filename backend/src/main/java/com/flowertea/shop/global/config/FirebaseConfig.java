package com.flowertea.shop.global.config;

import com.google.auth.oauth2.GoogleCredentials;
import com.google.cloud.firestore.Firestore;
import com.google.firebase.FirebaseApp;
import com.google.firebase.FirebaseOptions;
import com.google.firebase.cloud.FirestoreClient;
import lombok.extern.slf4j.Slf4j;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.core.io.ClassPathResource;

import javax.annotation.PostConstruct;
import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.io.InputStream;
import java.nio.charset.StandardCharsets;

@Configuration
@Slf4j
public class FirebaseConfig {

    @PostConstruct
    public void init() throws IOException {
        String firebaseConfigJson = System.getenv("FIREBASE_CONFIG_JSON");
        InputStream serviceAccount;

        if (firebaseConfigJson != null && !firebaseConfigJson.isEmpty()) {
            log.info("Loading Firebase credentials from environment variable (FIREBASE_CONFIG_JSON).");
            serviceAccount = new ByteArrayInputStream(firebaseConfigJson.getBytes(StandardCharsets.UTF_8));
        } else {
            try {
                serviceAccount = new ClassPathResource("firebase-service-account.json").getInputStream();
                log.info("Loading Firebase credentials from local firebase-service-account.json.");
            } catch (IOException e) {
                log.error("CRITICAL ERROR: Firebase credentials not found!");
                log.error("Please set the 'FIREBASE_CONFIG_JSON' environment variable or place 'firebase-service-account.json' in src/main/resources/.");
                log.error("Note: For security, 'firebase-service-account.json' should be added to .gitignore.");
                throw new RuntimeException("Firebase initialization failed: Credentials missing.", e);
            }
        }

        FirebaseOptions options = FirebaseOptions.builder()
                .setCredentials(GoogleCredentials.fromStream(serviceAccount))
                .build();

        if (FirebaseApp.getApps().isEmpty()) {
            FirebaseApp.initializeApp(options);
        }
    }

    @Bean
    public Firestore firestore() {
        return FirestoreClient.getFirestore();
    }
}
