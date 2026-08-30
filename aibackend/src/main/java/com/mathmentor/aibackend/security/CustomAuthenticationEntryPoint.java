package com.mathmentor.aibackend.security;

import tools.jackson.databind.ObjectMapper;

import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

import org.springframework.security.core.AuthenticationException;
import org.springframework.security.web.AuthenticationEntryPoint;

import org.springframework.stereotype.Component;

import java.io.IOException;

import java.util.HashMap;
import java.util.Map;

@Component
public class CustomAuthenticationEntryPoint
        implements AuthenticationEntryPoint {

    private final ObjectMapper objectMapper;


    public CustomAuthenticationEntryPoint(
            ObjectMapper objectMapper
    ) {

        this.objectMapper =
                objectMapper;
    }


    // =========================================================
    // HANDLE UNAUTHORIZED REQUEST
    // =========================================================

    @Override
    public void commence(
            HttpServletRequest request,
            HttpServletResponse response,
            AuthenticationException authException
    ) throws IOException, ServletException {


        response.setStatus(
                HttpServletResponse.SC_UNAUTHORIZED
        );


        response.setContentType(
                "application/json"
        );


        response.setCharacterEncoding(
                "UTF-8"
        );


        Map<String, Object> errorResponse =
                new HashMap<>();


        errorResponse.put(
                "status",
                401
        );


        errorResponse.put(
                "error",
                "Unauthorized"
        );


        errorResponse.put(
                "message",
                "Authentication required. Please provide a valid JWT token."
        );


        errorResponse.put(
                "path",
                request.getRequestURI()
        );


        response.getWriter().write(
                objectMapper.writeValueAsString(
                        errorResponse
                )
        );
    }
}