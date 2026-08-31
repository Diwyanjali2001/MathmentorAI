package com.mathmentor.aibackend.service;

import com.mathmentor.aibackend.dto.auth.LoginRequest;
import com.mathmentor.aibackend.dto.auth.LoginResponse;
import com.mathmentor.aibackend.dto.auth.RegisterRequest;
import com.mathmentor.aibackend.entity.Grade;
import com.mathmentor.aibackend.entity.User;
import com.mathmentor.aibackend.enums.Language;
import com.mathmentor.aibackend.enums.Role;
import com.mathmentor.aibackend.repository.GradeRepository;
import com.mathmentor.aibackend.repository.UserRepository;
import com.mathmentor.aibackend.security.JwtService;

import lombok.RequiredArgsConstructor;

import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final GradeRepository gradeRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtService jwtService;
    private final OTPService otpService;


    // =========================================================
    // REGISTER
    // =========================================================

    public void register(RegisterRequest request) {

        // -----------------------------------------------------
        // Validate request
        // -----------------------------------------------------

        if (request == null) {
            throw new RuntimeException("Registration request is required");
        }

        if (request.getFirstName() == null ||
                request.getFirstName().isBlank()) {

            throw new RuntimeException("First name is required");
        }

        if (request.getLastName() == null ||
                request.getLastName().isBlank()) {

            throw new RuntimeException("Last name is required");
        }

        if (request.getEmail() == null ||
                request.getEmail().isBlank()) {

            throw new RuntimeException("Email is required");
        }

        if (request.getPassword() == null ||
                request.getPassword().isBlank()) {

            throw new RuntimeException("Password is required");
        }

        if (request.getRole() == null ||
                request.getRole().isBlank()) {

            throw new RuntimeException("Role is required");
        }


        // -----------------------------------------------------
        // Normalize email
        // -----------------------------------------------------

        String email = request.getEmail()
                .trim()
                .toLowerCase();


        // -----------------------------------------------------
        // Check existing email
        // -----------------------------------------------------

        if (userRepository.findByEmail(email).isPresent()) {

            throw new RuntimeException(
                    "Email already registered"
            );
        }


        // -----------------------------------------------------
        // Create user
        // -----------------------------------------------------

        User user = new User();

        String fullName =
                request.getFirstName().trim()
                        + " "
                        + request.getLastName().trim();

        user.setName(fullName);

        user.setEmail(email);


        // -----------------------------------------------------
        // Password encryption
        // -----------------------------------------------------

        user.setPassword(
                passwordEncoder.encode(
                        request.getPassword()
                )
        );


        // =====================================================
        // ROLE
        // =====================================================

        try {

            Role role = Role.valueOf(
                    request.getRole()
                            .trim()
                            .toUpperCase()
            );

            // Only Student and Teacher can register
            // through public registration.

            if (role != Role.STUDENT &&
                    role != Role.TEACHER) {

                throw new RuntimeException(
                        "Only STUDENT or TEACHER can register"
                );
            }

            user.setRole(role);

        } catch (IllegalArgumentException e) {

            throw new RuntimeException(
                    "Invalid role: " + request.getRole()
            );
        }


        // =====================================================
        // LANGUAGE
        // =====================================================

        if (request.getLanguage() == null ||
                request.getLanguage().isBlank()) {

            user.setLanguage(
                    Language.ENGLISH
            );

        } else {

            try {

                user.setLanguage(
                        Language.valueOf(
                                request.getLanguage()
                                        .trim()
                                        .toUpperCase()
                        )
                );

            } catch (IllegalArgumentException e) {

                throw new RuntimeException(
                        "Invalid language: "
                                + request.getLanguage()
                );
            }
        }


        // =====================================================
        // STUDENT GRADE
        // =====================================================

        if (roleIsStudent(user)) {

            if (request.getGradeId() == null) {

                throw new RuntimeException(
                        "Grade is required for students"
                );
            }

            Grade grade =
                    gradeRepository
                            .findById(request.getGradeId())
                            .orElseThrow(() ->
                                    new RuntimeException(
                                            "Grade not found with id: "
                                                    + request.getGradeId()
                                    )
                            );

            user.setGrade(grade);

        } else {

            // Teacher does not need a grade
            user.setGrade(null);
        }


        // =====================================================
        // ACCOUNT STATUS
        // =====================================================

        user.setEmailVerified(false);

        user.setEnabled(true);


        // =====================================================
        // SAVE USER
        // =====================================================

        User savedUser =
                userRepository.save(user);


        // =====================================================
        // SEND REGISTRATION OTP
        // =====================================================

        otpService.sendOTP(savedUser);
    }


    // =========================================================
    // Helper method
    // =========================================================

    private boolean roleIsStudent(User user) {

        return user.getRole() == Role.STUDENT;
    }


    // =========================================================
    // LOGIN
    // =========================================================

    public LoginResponse login(LoginRequest request) {

        if (request == null) {

            throw new RuntimeException(
                    "Login request is required"
            );
        }

        if (request.getEmail() == null ||
                request.getEmail().isBlank()) {

            throw new RuntimeException(
                    "Email is required"
            );
        }

        if (request.getPassword() == null ||
                request.getPassword().isBlank()) {

            throw new RuntimeException(
                    "Password is required"
            );
        }


        // -----------------------------------------------------
        // Normalize email
        // -----------------------------------------------------

        String email =
                request.getEmail()
                        .trim()
                        .toLowerCase();


        // -----------------------------------------------------
        // Authenticate
        // -----------------------------------------------------

        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        email,
                        request.getPassword()
                )
        );


        // -----------------------------------------------------
        // Find user
        // -----------------------------------------------------

        User user =
                userRepository
                        .findByEmail(email)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "User not found"
                                )
                        );


        // -----------------------------------------------------
        // Check account enabled
        // -----------------------------------------------------

        if (!user.isEnabled()) {

            throw new RuntimeException(
                    "Account is disabled"
            );
        }


        // -----------------------------------------------------
        // Check email verification
        // -----------------------------------------------------

        if (!user.isEmailVerified()) {

            throw new RuntimeException(
                    "Please verify your email before logging in"
            );
        }


        // -----------------------------------------------------
        // Generate JWT
        // -----------------------------------------------------

        String token =
                jwtService.generateToken(

                        org.springframework.security
                                .core
                                .userdetails
                                .User

                                .withUsername(
                                        user.getEmail()
                                )

                                .password(
                                        user.getPassword()
                                )

                                .authorities(
                                        "ROLE_"
                                                + user.getRole().name()
                                )

                                .build()
                );


        // -----------------------------------------------------
        // Return login response
        // -----------------------------------------------------

        return new LoginResponse(

                token,

                "Login successful",

                user.getId(),

                user.getEmail(),

                user.getRole().name()
        );
    }


    // =========================================================
    // LOGOUT
    // =========================================================

    public void logout() {

        /*
         * JWT authentication is stateless.
         *
         * The frontend should remove the JWT token
         * from localStorage/sessionStorage/cookie.
         */
    }
}