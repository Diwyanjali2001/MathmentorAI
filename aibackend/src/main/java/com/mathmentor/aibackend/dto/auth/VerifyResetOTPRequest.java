package com.mathmentor.aibackend.dto.auth;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class VerifyResetOTPRequest {

    private String email;
    private String otp;
}