package com.mathmentor.aibackend.service;

import com.mathmentor.aibackend.dto.user.LanguageUpdateRequest;
import com.mathmentor.aibackend.dto.user.UpdateUserRequest;
import com.mathmentor.aibackend.dto.user.UserResponse;

import com.mathmentor.aibackend.entity.Grade;
import com.mathmentor.aibackend.entity.User;

import com.mathmentor.aibackend.enums.Language;

import com.mathmentor.aibackend.repository.GradeRepository;
import com.mathmentor.aibackend.repository.UserRepository;

import lombok.RequiredArgsConstructor;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;

    private final GradeRepository gradeRepository;

    private final OTPService otpService;


    // =========================================================
    // GET USER BY ID
    // =========================================================

    public UserResponse getUserById(
            Long userId
    ) {

        User user =
                userRepository
                        .findById(userId)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "User not found"
                                )
                        );

        return convertToResponse(user);
    }


    // =========================================================
    // UPDATE USER
    // =========================================================

    @Transactional
    public UserResponse updateUser(
            Long userId,
            UpdateUserRequest request
    ) {

        if (request == null) {

            throw new RuntimeException(
                    "Update request is required"
            );
        }


        User user =
                userRepository
                        .findById(userId)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "User not found"
                                )
                        );


        // -----------------------------------------------------
        // Update name
        // -----------------------------------------------------

        String firstName =
                request.getFirstName();

        String lastName =
                request.getLastName();


        if (firstName != null &&
                !firstName.isBlank() &&
                lastName != null &&
                !lastName.isBlank()) {

            user.setName(
                    firstName.trim()
                            + " "
                            + lastName.trim()
            );

        } else if (firstName != null &&
                !firstName.isBlank()) {

            user.setName(
                    firstName.trim()
            );

        } else if (lastName != null &&
                !lastName.isBlank()) {

            user.setName(
                    lastName.trim()
            );
        }


        // -----------------------------------------------------
        // Update email
        // -----------------------------------------------------

        boolean emailChanged = false;


        if (request.getEmail() != null &&
                !request.getEmail().isBlank() &&
                !request.getEmail()
                        .trim()
                        .equalsIgnoreCase(
                                user.getEmail()
                        )) {

            String newEmail =
                    request.getEmail()
                            .trim()
                            .toLowerCase();


            if (userRepository
                    .findByEmail(newEmail)
                    .isPresent()) {

                throw new RuntimeException(
                        "Email already registered"
                );
            }


            user.setEmail(
                    newEmail
            );


            /*
             * New email must be verified.
             */
            user.setEmailVerified(
                    false
            );


            emailChanged = true;
        }


        // -----------------------------------------------------
        // Update grade
        // -----------------------------------------------------

        if (request.getGradeId() != null) {

            Grade grade =
                    gradeRepository
                            .findById(
                                    request.getGradeId()
                            )
                            .orElseThrow(() ->
                                    new RuntimeException(
                                            "Grade not found"
                                    )
                            );


            user.setGrade(
                    grade
            );
        }


        // -----------------------------------------------------
        // Save user
        // -----------------------------------------------------

        User updatedUser =
                userRepository.save(user);


        // -----------------------------------------------------
        // Send OTP to new email
        // -----------------------------------------------------

        if (emailChanged) {

            otpService.sendOTP(
                    updatedUser
            );
        }


        return convertToResponse(
                updatedUser
        );
    }


    // =========================================================
    // UPDATE LANGUAGE
    // =========================================================

    public UserResponse updateLanguage(
            Long userId,
            LanguageUpdateRequest request
    ) {

        User user =
                userRepository
                        .findById(userId)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "User not found"
                                )
                        );


        if (request == null ||
                request.getLanguage() == null ||
                request.getLanguage().isBlank()) {

            throw new RuntimeException(
                    "Language is required"
            );
        }


        try {

            Language language =
                    Language.valueOf(
                            request.getLanguage()
                                    .trim()
                                    .toUpperCase()
                    );


            user.setLanguage(
                    language
            );

        } catch (IllegalArgumentException e) {

            throw new RuntimeException(
                    "Invalid language: "
                            + request.getLanguage()
            );
        }


        User updatedUser =
                userRepository.save(user);


        return convertToResponse(
                updatedUser
        );
    }


    // =========================================================
    // DELETE USER
    // =========================================================

    @Transactional
    public void deleteUser(
            Long userId
    ) {

        User user =
                userRepository
                        .findById(userId)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "User not found"
                                )
                        );


        userRepository.delete(
                user
        );
    }


    // =========================================================
    // ENABLE / DISABLE USER
    // =========================================================

    public UserResponse updateUserStatus(
            Long userId,
            boolean enabled
    ) {

        User user =
                userRepository
                        .findById(userId)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "User not found"
                                )
                        );


        user.setEnabled(
                enabled
        );


        User updatedUser =
                userRepository.save(
                        user
                );


        return convertToResponse(
                updatedUser
        );
    }


    // =========================================================
    // CONVERT USER -> RESPONSE
    // =========================================================

    private UserResponse convertToResponse(
            User user
    ) {

        String firstName = "";

        String lastName = "";


        if (user.getName() != null &&
                !user.getName().trim().isEmpty()) {

            String[] nameParts =
                    user.getName()
                            .trim()
                            .split(
                                    "\\s+",
                                    2
                            );


            firstName =
                    nameParts[0];


            if (nameParts.length > 1) {

                lastName =
                        nameParts[1];
            }
        }


        Long gradeId = null;


        if (user.getGrade() != null) {

            gradeId =
                    user.getGrade()
                            .getId();
        }


        return new UserResponse(
                user.getId(),
                firstName,
                lastName,
                user.getEmail(),
                user.getRole().name(),
                gradeId,
                user.getLanguage().name(),
                user.isEnabled()
        );
    }
}