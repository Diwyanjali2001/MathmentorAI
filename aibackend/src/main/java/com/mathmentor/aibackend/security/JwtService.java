package com.mathmentor.aibackend.security;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;

import org.springframework.beans.factory.annotation.Value;

import org.springframework.security.core.userdetails.UserDetails;

import org.springframework.stereotype.Service;

import javax.crypto.SecretKey;

import java.nio.charset.StandardCharsets;

import java.util.Date;
import java.util.function.Function;

@Service
public class JwtService {

    @Value("${jwt.secret}")
    private String secretKey;

    @Value("${jwt.expiration}")
    private long jwtExpiration;


    // =========================================================
    // GENERATE TOKEN
    // =========================================================

    public String generateToken(
            UserDetails userDetails
    ) {

        if (userDetails == null ||
                userDetails.getUsername() == null) {

            throw new IllegalArgumentException(
                    "User details are required"
            );
        }


        return Jwts.builder()

                .subject(
                        userDetails.getUsername()
                )

                .issuedAt(
                        new Date()
                )

                .expiration(
                        new Date(
                                System.currentTimeMillis()
                                        + jwtExpiration
                        )
                )

                .signWith(
                        getSigningKey()
                )

                .compact();
    }


    // =========================================================
    // EXTRACT USERNAME
    // =========================================================

    public String extractUsername(
            String token
    ) {

        return extractClaim(
                token,
                Claims::getSubject
        );
    }


    // =========================================================
    // EXTRACT CLAIM
    // =========================================================

    public <T> T extractClaim(
            String token,
            Function<Claims, T> claimsResolver
    ) {

        Claims claims =
                extractAllClaims(token);

        return claimsResolver.apply(
                claims
        );
    }


    // =========================================================
    // EXTRACT ALL CLAIMS
    // =========================================================

    private Claims extractAllClaims(
            String token
    ) {

        if (token == null ||
                token.isBlank()) {

            throw new IllegalArgumentException(
                    "JWT token is required"
            );
        }


        return Jwts.parser()

                .verifyWith(
                        getSigningKey()
                )

                .build()

                .parseSignedClaims(
                        token
                )

                .getPayload();
    }


    // =========================================================
    // GET SIGNING KEY
    // =========================================================

    private SecretKey getSigningKey() {

        if (secretKey == null ||
                secretKey.isBlank()) {

            throw new IllegalStateException(
                    "JWT secret is not configured"
            );
        }


        byte[] keyBytes =
                secretKey.getBytes(
                        StandardCharsets.UTF_8
                );


        return Keys.hmacShaKeyFor(
                keyBytes
        );
    }


    // =========================================================
    // CHECK EXPIRATION
    // =========================================================

    public boolean isTokenExpired(
            String token
    ) {

        return extractExpiration(
                token
        ).before(
                new Date()
        );
    }


    // =========================================================
    // EXTRACT EXPIRATION
    // =========================================================

    private Date extractExpiration(
            String token
    ) {

        return extractClaim(
                token,
                Claims::getExpiration
        );
    }


    // =========================================================
    // VALIDATE TOKEN
    // =========================================================

    public boolean isTokenValid(
            String token,
            UserDetails userDetails
    ) {

        try {

            if (token == null ||
                    token.isBlank() ||
                    userDetails == null) {

                return false;
            }


            String username =
                    extractUsername(
                            token
                    );


            return username != null
                    &&
                    username.equals(
                            userDetails.getUsername()
                    )
                    &&
                    !isTokenExpired(
                            token
                    );

        } catch (
                io.jsonwebtoken.JwtException
                | IllegalArgumentException e
        ) {

            return false;
        }
    }
}