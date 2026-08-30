package com.mathmentor.aibackend.security;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

import lombok.RequiredArgsConstructor;

import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;

import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;

import org.springframework.stereotype.Component;

import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;

@Component
@RequiredArgsConstructor
public class JwtAuthenticationFilter
        extends OncePerRequestFilter {

    private final JwtService jwtService;

    private final UserDetailsService userDetailsService;


    // =========================================================
    // FILTER REQUEST
    // =========================================================

    @Override
    protected void doFilterInternal(
            HttpServletRequest request,
            HttpServletResponse response,
            FilterChain filterChain
    ) throws ServletException, IOException {


        final String authHeader =
                request.getHeader("Authorization");


        // -----------------------------------------------------
        // No Authorization header
        // -----------------------------------------------------

        if (authHeader == null ||
                authHeader.isBlank() ||
                !authHeader.startsWith("Bearer ")) {

            filterChain.doFilter(
                    request,
                    response
            );

            return;
        }


        final String jwt =
                authHeader.substring(7).trim();


        // -----------------------------------------------------
        // Empty token
        // -----------------------------------------------------

        if (jwt.isBlank()) {

            filterChain.doFilter(
                    request,
                    response
            );

            return;
        }


        try {

            // -------------------------------------------------
            // Extract email
            // -------------------------------------------------

            String username =
                    jwtService.extractUsername(jwt);


            // -------------------------------------------------
            // Authenticate only if no existing auth
            // -------------------------------------------------

            if (username != null &&
                    !username.isBlank() &&
                    SecurityContextHolder
                            .getContext()
                            .getAuthentication() == null) {


                UserDetails userDetails =
                        userDetailsService
                                .loadUserByUsername(
                                        username
                                );


                // -------------------------------------------------
                // Validate JWT
                // -------------------------------------------------

                if (jwtService.isTokenValid(
                        jwt,
                        userDetails
                )) {


                    UsernamePasswordAuthenticationToken
                            authenticationToken =

                            new UsernamePasswordAuthenticationToken(
                                    userDetails,
                                    null,
                                    userDetails
                                            .getAuthorities()
                            );


                    authenticationToken.setDetails(
                            new WebAuthenticationDetailsSource()
                                    .buildDetails(
                                            request
                                    )
                    );


                    SecurityContextHolder
                            .getContext()
                            .setAuthentication(
                                    authenticationToken
                            );
                }
            }

        } catch (Exception e) {

            /*
             * Do not allow an invalid JWT to remain
             * in the SecurityContext.
             */

            SecurityContextHolder.clearContext();
        }


        // -----------------------------------------------------
        // Continue request
        // -----------------------------------------------------

        filterChain.doFilter(
                request,
                response
        );
    }
}