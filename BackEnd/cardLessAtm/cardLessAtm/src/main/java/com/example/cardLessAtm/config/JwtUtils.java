package com.example.cardLessAtm.config;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import org.springframework.beans.factory.annotation.Value;

import java.util.Date;
import java.util.function.Function;

public class JwtUtils {
    @Value("${jwt.secret}")
    private String SECRET_KEY;

    @Value("${jwt.expirationMillis}")
    private long expirationMillis;

    public String extractUsername(String token){
        return null;
    }
    public Date extractExpiration(String token){

    }
    public <T> T extractClaim(String token, Function<Claims, T> claimsResolver){
        final Claims claims = Jwts.parser().setSigningKey(SECRET_KEY)
                .getClass(tok
    }
}
