package com.mathmentor.aibackend.service;

import com.mathmentor.aibackend.entity.User;
import com.mathmentor.aibackend.entity.OTP;
import lombok.RequiredArgsConstructor;

import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class EmailService {

    private final JavaMailSender mailSender;

    // =========================================================
    // SEND OTP EMAIL
    // =========================================================

    public void sendOTPEmail(User user, OTP otp) {

        SimpleMailMessage message = new SimpleMailMessage();

        message.setTo(user.getEmail());
        message.setSubject("Math Mentor - Email Verification OTP");

        message.setText(
                "Hello " + user.getName() + ",\n\n" +

                "Welcome to Math Mentor!\n\n" +

                "Your email verification OTP is:\n\n" +

                otp.getOtpCode() + "\n\n" +

                "This OTP will expire at: "
                + otp.getExpiryTime() + "\n\n" +

                "Please do not share this OTP with anyone.\n\n" +

                "Thank you,\n" +
                "Math Mentor Team"
        );

        mailSender.send(message);
    }


    // =========================================================
    // SEND PASSWORD RESET OTP
    // =========================================================

    public void sendPasswordResetEmail(User user, OTP otp) {

        SimpleMailMessage message = new SimpleMailMessage();

        message.setTo(user.getEmail());

        message.setSubject(
                "Math Mentor - Password Reset OTP"
        );

        message.setText(
                "Hello " + user.getName() + ",\n\n" +

                "We received a request to reset your Math Mentor password.\n\n" +

                "Your password reset OTP is:\n\n" +

                otp.getOtpCode() + "\n\n" +

                "This OTP will expire at: "
                + otp.getExpiryTime() + "\n\n" +

                "If you did not request a password reset, "
                + "please ignore this email.\n\n" +

                "Thank you,\n" +
                "Math Mentor Team"
        );

        mailSender.send(message);
    }


    // =========================================================
    // SEND WELCOME EMAIL
    // =========================================================

    public void sendWelcomeEmail(User user) {

        SimpleMailMessage message = new SimpleMailMessage();

        message.setTo(user.getEmail());

        message.setSubject(
                "Welcome to Math Mentor!"
        );

        message.setText(
                "Hello " + user.getName() + ",\n\n" +

                "Welcome to Math Mentor!\n\n" +

                "Your account has been successfully created.\n\n" +

                "You can now log in and start learning Mathematics "
                + "with personalized lessons, quizzes and AI assistance.\n\n" +

                "Happy Learning!\n\n" +

                "Math Mentor Team"
        );

        mailSender.send(message);
    }
}