package com.mathmentor.aibackend.service;

import com.mathmentor.aibackend.dto.auth.ChangePasswordRequest;
import com.mathmentor.aibackend.dto.auth.ForgotPasswordRequest;
import com.mathmentor.aibackend.dto.auth.ResetPasswordRequest;
import com.mathmentor.aibackend.dto.auth.VerifyResetOTPRequest;
import com.mathmentor.aibackend.entity.OTP;
import com.mathmentor.aibackend.entity.User;
import com.mathmentor.aibackend.repository.OTPRepository;
import com.mathmentor.aibackend.repository.UserRepository;

import lombok.RequiredArgsConstructor;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
public class PasswordResetService {

    private final UserRepository userRepository;
    private final OTPRepository otpRepository;
    private final OTPService otpService;
    private final PasswordEncoder passwordEncoder;


    // =========================================================
    // FORGOT PASSWORD
    // =========================================================

    @Transactional
    public void forgotPassword(
            ForgotPasswordRequest request
    ) {

        if (request == null ||
                request.getEmail() == null ||
                request.getEmail().isBlank()) {

            throw new RuntimeException(
                    "Email is required"
            );
        }

        String email = request.getEmail().trim();

        User user = userRepository
                .findByEmail(email)
                .orElseThrow(() ->
                        new RuntimeException(
                                "User not found with this email"
                        )
                );

        // Remove old OTPs and send a new reset OTP
        otpService.sendResetOTP(user);
    }


    // =========================================================
    // VERIFY RESET OTP
    // =========================================================

    @Transactional
    public void verifyResetOTP(
            VerifyResetOTPRequest request
    ) {

        OTP otp = getValidResetOTP(
                request.getEmail(),
                request.getOtp()
        );

        // Mark OTP as verified
        otp.setVerified(true);

        otpRepository.save(otp);
    }


    // =========================================================
    // RESET PASSWORD
    // =========================================================

    @Transactional
    public void resetPassword(
            ResetPasswordRequest request
    ) {

        if (request == null) {

            throw new RuntimeException(
                    "Reset password request is required"
            );
        }

        if (request.getEmail() == null ||
                request.getEmail().isBlank()) {

            throw new RuntimeException(
                    "Email is required"
            );
        }

        if (request.getOtp() == null ||
                request.getOtp().isBlank()) {

            throw new RuntimeException(
                    "OTP is required"
            );
        }

        if (request.getNewPassword() == null ||
                request.getNewPassword().isBlank()) {

            throw new RuntimeException(
                    "New password is required"
            );
        }

        if (request.getConfirmPassword() == null ||
                request.getConfirmPassword().isBlank()) {

            throw new RuntimeException(
                    "Confirm password is required"
            );
        }

        // -----------------------------------------------------
        // Check password confirmation
        // -----------------------------------------------------

        if (!request.getNewPassword()
                .equals(request.getConfirmPassword())) {

            throw new RuntimeException(
                    "New password and confirm password do not match"
            );
        }


        // -----------------------------------------------------
        // Find user
        // -----------------------------------------------------

        User user = userRepository
                .findByEmail(request.getEmail().trim())
                .orElseThrow(() ->
                        new RuntimeException(
                                "User not found"
                        )
                );


        // -----------------------------------------------------
        // Find the OTP
        // -----------------------------------------------------

        OTP otp = otpRepository
                .findByUserAndOtpCode(
                        user,
                        request.getOtp().trim()
                )
                .orElseThrow(() ->
                        new RuntimeException(
                                "Invalid OTP"
                        )
                );


        // -----------------------------------------------------
        // OTP must be verified first
        // -----------------------------------------------------

        if (!otp.isVerified()) {

            throw new RuntimeException(
                    "Please verify the OTP before resetting the password"
            );
        }


        // -----------------------------------------------------
        // Check OTP expiry
        // -----------------------------------------------------

        if (otp.getExpiryTime() == null ||
                otp.getExpiryTime()
                        .isBefore(LocalDateTime.now())) {

            throw new RuntimeException(
                    "OTP has expired"
            );
        }


        // -----------------------------------------------------
        // Don't allow same password
        // -----------------------------------------------------

        if (passwordEncoder.matches(
                request.getNewPassword(),
                user.getPassword()
        )) {

            throw new RuntimeException(
                    "New password must be different from the current password"
            );
        }


        // -----------------------------------------------------
        // Save new password
        // -----------------------------------------------------

        user.setPassword(
                passwordEncoder.encode(
                        request.getNewPassword()
                )
        );

        userRepository.save(user);


        // -----------------------------------------------------
        // OTP is no longer needed
        // -----------------------------------------------------

        otpRepository.delete(otp);
    }


    // =========================================================
    // CHANGE PASSWORD
    // =========================================================
    //
    // This is for an already logged-in user.
    //
    // email = current authenticated user's email
    //
    // =========================================================

    @Transactional
    public void changePassword(
            String email,
            ChangePasswordRequest request
    ) {

        if (email == null || email.isBlank()) {

            throw new RuntimeException(
                    "User email is required"
            );
        }

        if (request == null) {

            throw new RuntimeException(
                    "Change password request is required"
            );
        }

        if (request.getCurrentPassword() == null ||
                request.getCurrentPassword().isBlank()) {

            throw new RuntimeException(
                    "Current password is required"
            );
        }

        if (request.getNewPassword() == null ||
                request.getNewPassword().isBlank()) {

            throw new RuntimeException(
                    "New password is required"
            );
        }

        if (request.getConfirmPassword() == null ||
                request.getConfirmPassword().isBlank()) {

            throw new RuntimeException(
                    "Confirm password is required"
            );
        }


        // -----------------------------------------------------
        // Find user
        // -----------------------------------------------------

        User user = userRepository
                .findByEmail(email.trim())
                .orElseThrow(() ->
                        new RuntimeException(
                                "User not found"
                        )
                );


        // -----------------------------------------------------
        // Check current password
        // -----------------------------------------------------

        if (!passwordEncoder.matches(
                request.getCurrentPassword(),
                user.getPassword()
        )) {

            throw new RuntimeException(
                    "Current password is incorrect"
            );
        }


        // -----------------------------------------------------
        // Check confirmation
        // -----------------------------------------------------

        if (!request.getNewPassword()
                .equals(request.getConfirmPassword())) {

            throw new RuntimeException(
                    "New password and confirm password do not match"
            );
        }


        // -----------------------------------------------------
        // Check same password
        // -----------------------------------------------------

        if (passwordEncoder.matches(
                request.getNewPassword(),
                user.getPassword()
        )) {

            throw new RuntimeException(
                    "New password must be different from the current password"
            );
        }


        // -----------------------------------------------------
        // Save new password
        // -----------------------------------------------------

        user.setPassword(
                passwordEncoder.encode(
                        request.getNewPassword()
                )
        );

        userRepository.save(user);
    }


    // =========================================================
    // INTERNAL - GET VALID RESET OTP
    // =========================================================

    private OTP getValidResetOTP(
            String email,
            String otpCode
    ) {

        if (email == null || email.isBlank()) {

            throw new RuntimeException(
                    "Email is required"
            );
        }

        if (otpCode == null || otpCode.isBlank()) {

            throw new RuntimeException(
                    "OTP is required"
            );
        }

        User user = userRepository
                .findByEmail(email.trim())
                .orElseThrow(() ->
                        new RuntimeException(
                                "User not found"
                        )
                );

        OTP otp = otpRepository
                .findByUserAndOtpCode(
                        user,
                        otpCode.trim()
                )
                .orElseThrow(() ->
                        new RuntimeException(
                                "Invalid OTP"
                        )
                );


        // -----------------------------------------------------
        // Check already verified
        // -----------------------------------------------------

        if (otp.isVerified()) {

            throw new RuntimeException(
                    "OTP has already been verified"
            );
        }


        // -----------------------------------------------------
        // Check expiry
        // -----------------------------------------------------

        if (otp.getExpiryTime() == null ||
                otp.getExpiryTime()
                        .isBefore(LocalDateTime.now())) {

            throw new RuntimeException(
                    "OTP has expired"
            );
        }

        return otp;
    }
}