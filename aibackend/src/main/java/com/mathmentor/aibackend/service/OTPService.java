package com.mathmentor.aibackend.service;

import com.mathmentor.aibackend.dto.auth.ResendOTPRequest;
import com.mathmentor.aibackend.dto.auth.VerifyOTPRequest;
import com.mathmentor.aibackend.dto.auth.VerifyResetOTPRequest;
import com.mathmentor.aibackend.entity.OTP;
import com.mathmentor.aibackend.entity.User;
import com.mathmentor.aibackend.repository.OTPRepository;
import com.mathmentor.aibackend.repository.UserRepository;

import lombok.RequiredArgsConstructor;

import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.Random;

@Service
@RequiredArgsConstructor
public class OTPService {

    private final OTPRepository otpRepository;
    private final UserRepository userRepository;
    private final EmailService emailService;


    // =========================================================
    // GENERATE OTP
    // =========================================================

    public String generateOTP() {

        Random random = new Random();

        return String.format(
                "%06d",
                random.nextInt(1_000_000)
        );
    }


    // =========================================================
    // SEND REGISTRATION OTP
    // =========================================================

    public void sendOTP(User user) {

        // Delete previous OTP
        otpRepository.deleteByUser(user);

        // Generate new OTP
        String otpCode = generateOTP();

        // Create OTP entity
        OTP otp = new OTP();

        otp.setOtpCode(otpCode);
        otp.setUser(user);
        otp.setVerified(false);

        // OTP valid for 5 minutes
        otp.setExpiryTime(
                LocalDateTime.now().plusMinutes(5)
        );

        // Save OTP
        otpRepository.save(otp);

        // Send email
        emailService.sendOTPEmail(user, otp);
    }


    // =========================================================
    // VERIFY REGISTRATION OTP
    // =========================================================

    public void verifyOTP(VerifyOTPRequest request) {

        User user = userRepository
                .findByEmail(request.getEmail())
                .orElseThrow(() ->
                        new RuntimeException(
                                "User not found"
                        )
                );

        OTP otp = otpRepository
                .findByUserAndOtpCode(
                        user,
                        request.getOtp()
                )
                .orElseThrow(() ->
                        new RuntimeException(
                                "Invalid OTP"
                        )
                );

        // Check already verified
        if (otp.isVerified()) {

            throw new RuntimeException(
                    "OTP already verified"
            );
        }

        // Check expiry
        if (otp.getExpiryTime()
                .isBefore(LocalDateTime.now())) {

            throw new RuntimeException(
                    "OTP has expired"
            );
        }

        // Mark OTP as verified
        otp.setVerified(true);
        otpRepository.save(otp);

        // Verify user's email
        user.setEmailVerified(true);
        userRepository.save(user);
    }


    // =========================================================
    // RESEND REGISTRATION OTP
    // =========================================================

    public void resendOTP(ResendOTPRequest request) {

        User user = userRepository
                .findByEmail(request.getEmail())
                .orElseThrow(() ->
                        new RuntimeException(
                                "User not found"
                        )
                );

        // Don't resend if already verified
        if (user.isEmailVerified()) {

            throw new RuntimeException(
                    "Email is already verified"
            );
        }

        // Generate and send new OTP
        sendOTP(user);
    }


    // =========================================================
    // VERIFY RESET PASSWORD OTP
    // =========================================================

    public void verifyResetOTP(
            VerifyResetOTPRequest request
    ) {

        User user = userRepository
                .findByEmail(request.getEmail())
                .orElseThrow(() ->
                        new RuntimeException(
                                "User not found"
                        )
                );

        OTP otp = otpRepository
                .findByUserAndOtpCode(
                        user,
                        request.getOtp()
                )
                .orElseThrow(() ->
                        new RuntimeException(
                                "Invalid OTP"
                        )
                );

        // Check already verified
        if (otp.isVerified()) {

            throw new RuntimeException(
                    "OTP already verified"
            );
        }

        // Check expiry
        if (otp.getExpiryTime()
                .isBefore(LocalDateTime.now())) {

            throw new RuntimeException(
                    "OTP has expired"
            );
        }

        // Mark OTP as verified
        otp.setVerified(true);

        otpRepository.save(otp);
    }


    // =========================================================
    // SEND PASSWORD RESET OTP
    // =========================================================

    public void sendResetOTP(User user) {

        // Delete old OTP
        otpRepository.deleteByUser(user);

        // Generate new OTP
        String otpCode = generateOTP();

        // Create OTP entity
        OTP otp = new OTP();

        otp.setOtpCode(otpCode);
        otp.setUser(user);
        otp.setVerified(false);

        // OTP valid for 5 minutes
        otp.setExpiryTime(
                LocalDateTime.now().plusMinutes(5)
        );

        // Save OTP
        otpRepository.save(otp);

        // Send password reset email
        emailService.sendPasswordResetEmail(
                user,
                otp
        );
    }


    // =========================================================
    // DELETE OTP
    // =========================================================

    public void deleteOTP(User user) {

        otpRepository.deleteByUser(user);
    }
}