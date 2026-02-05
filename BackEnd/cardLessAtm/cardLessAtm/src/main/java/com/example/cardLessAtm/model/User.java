package com.example.cardLessAtm.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDateTime;
import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Document(collection = "users")
public class User {
    @Id
    private String id;

    private String username;
    private String password;
    private String mobile;
    private String pin;
    private String roles = "ROLE_USER";
    private boolean active = true;
    private LocalDateTime createdAt = LocalDateTime.now();
}
