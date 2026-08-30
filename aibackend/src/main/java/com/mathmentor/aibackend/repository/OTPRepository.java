package com.mathmentor.aibackend.repository;

import com.mathmentor.aibackend.entity.OTP;
import com.mathmentor.aibackend.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface OTPRepository extends JpaRepository<OTP, Long> {

    Optional<OTP> findByUserAndOtpCode(User user, String otpCode);

    Optional<OTP> findTopByUserOrderByIdDesc(User user);

    void deleteByUser(User user);
}