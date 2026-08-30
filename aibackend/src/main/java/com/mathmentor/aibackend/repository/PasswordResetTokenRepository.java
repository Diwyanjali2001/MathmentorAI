package com.mathmentor.aibackend.repository;

import com.mathmentor.aibackend.entity.PasswordResetToken;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

public interface PasswordResetTokenRepository
        extends JpaRepository<PasswordResetToken, Long> {

}