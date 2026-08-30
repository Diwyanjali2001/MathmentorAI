package com.mathmentor.aibackend.controller;

import com.mathmentor.aibackend.dto.auth.ChangePasswordRequest;
import com.mathmentor.aibackend.dto.auth.ForgotPasswordRequest;
import com.mathmentor.aibackend.dto.auth.LoginRequest;
import com.mathmentor.aibackend.dto.auth.LoginResponse;
import com.mathmentor.aibackend.dto.auth.RegisterRequest;
import com.mathmentor.aibackend.dto.auth.ResendOTPRequest;
import com.mathmentor.aibackend.dto.auth.ResetPasswordRequest;
import com.mathmentor.aibackend.dto.auth.VerifyOTPRequest;
import com.mathmentor.aibackend.dto.auth.VerifyResetOTPRequest;

import com.mathmentor.aibackend.service.AuthService;
import com.mathmentor.aibackend.service.OTPService;
import com.mathmentor.aibackend.service.PasswordResetService;

import lombok.RequiredArgsConstructor;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;

import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {


    private final AuthService authService;

    private final OTPService otpService;

    private final PasswordResetService passwordResetService;


    // =========================================================
    // REGISTER
    // =========================================================
    //
    // POST /api/auth/register
    //
    // After successful registration:
    // User is created and registration OTP is sent.
    //
    // =========================================================

    @PostMapping("/register")
    public ResponseEntity<String> register(
            @RequestBody RegisterRequest request
    ) {

        authService.register(request);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(
                        "Registration successful. "
                                + "Please check your email for the OTP."
                );
    }


    // =========================================================
    // LOGIN
    // =========================================================
    //
    // POST /api/auth/login
    //
    // Returns JWT token.
    //
    // =========================================================

    @PostMapping("/login")
    public ResponseEntity<LoginResponse> login(
            @RequestBody LoginRequest request
    ) {

        LoginResponse response =
                authService.login(request);

        return ResponseEntity.ok(
                response
        );
    }


    // =========================================================
    // VERIFY REGISTRATION OTP
    // =========================================================
    //
    // POST /api/auth/verify-otp
    //
    // =========================================================

    @PostMapping("/verify-otp")
    public ResponseEntity<String> verifyOTP(
            @RequestBody VerifyOTPRequest request
    ) {

        otpService.verifyOTP(request);

        return ResponseEntity.ok(
                "Email verified successfully."
        );
    }


    // =========================================================
    // RESEND REGISTRATION OTP
    // =========================================================
    //
    // POST /api/auth/resend-otp
    //
    // =========================================================

    @PostMapping("/resend-otp")
    public ResponseEntity<String> resendOTP(
            @RequestBody ResendOTPRequest request
    ) {

        otpService.resendOTP(request);

        return ResponseEntity.ok(
                "A new OTP has been sent to your email."
        );
    }


    // =========================================================
    // FORGOT PASSWORD
    // =========================================================
    //
    // POST /api/auth/forgot-password
    //
    // Sends password reset OTP.
    //
    // =========================================================

    @PostMapping("/forgot-password")
    public ResponseEntity<String> forgotPassword(
            @RequestBody ForgotPasswordRequest request
    ) {

        passwordResetService
                .forgotPassword(request);

        return ResponseEntity.ok(
                "Password reset OTP has been sent to your email."
        );
    }


    // =========================================================
    // VERIFY RESET OTP
    // =========================================================
    //
    // POST /api/auth/verify-reset-otp
    //
    // =========================================================

    @PostMapping("/verify-reset-otp")
    public ResponseEntity<String> verifyResetOTP(
            @RequestBody VerifyResetOTPRequest request
    ) {

        passwordResetService
                .verifyResetOTP(request);

        return ResponseEntity.ok(
                "Reset OTP verified successfully."
        );
    }


    // =========================================================
    // RESET PASSWORD
    // =========================================================
    //
    // POST /api/auth/reset-password
    //
    // =========================================================

    @PostMapping("/reset-password")
    public ResponseEntity<String> resetPassword(
            @RequestBody ResetPasswordRequest request
    ) {

        passwordResetService
                .resetPassword(request);

        return ResponseEntity.ok(
                "Password reset successfully."
        );
    }


    // =========================================================
    // CHANGE PASSWORD
    // =========================================================
    //
    // POST /api/auth/change-password
    //
    // This endpoint requires JWT authentication.
    //
    // The user's email is obtained from the authenticated
    // SecurityContext instead of accepting it from the client.
    //
    // =========================================================

    @PostMapping("/change-password")
    public ResponseEntity<String> changePassword(
            @RequestBody ChangePasswordRequest request
    ) {

        String email =
                getAuthenticatedUserEmail();

        passwordResetService.changePassword(
                email,
                request
        );

        return ResponseEntity.ok(
                "Password changed successfully."
        );
    }


    // =========================================================
    // LOGOUT
    // =========================================================
    //
    // POST /api/auth/logout
    //
    // JWT is stateless, so actual token removal is handled
    // by the frontend/client.
    //
    // =========================================================

    @PostMapping("/logout")
    public ResponseEntity<String> logout() {

        authService.logout();

        return ResponseEntity.ok(
                "Logout successful. "
                        + "Please remove the JWT token from the client."
        );
    }


    // =========================================================
    // GET AUTHENTICATED USER EMAIL
    // =========================================================

    private String getAuthenticatedUserEmail() {

        Authentication authentication =
                SecurityContextHolder
                        .getContext()
                        .getAuthentication();


        if (authentication == null ||
                !authentication.isAuthenticated() ||
                authentication.getName() == null ||
                authentication.getName().isBlank()) {

            throw new RuntimeException(
                    "Authenticated user not found"
            );
        }


        return authentication
                .getName()
                .trim()
                .toLowerCase();
    }
}
