package com.mathmentor.aibackend.controller;

import com.mathmentor.aibackend.dto.user.LanguageUpdateRequest;
import com.mathmentor.aibackend.dto.user.UpdateUserRequest;
import com.mathmentor.aibackend.dto.user.UserResponse;
import com.mathmentor.aibackend.entity.User;
import com.mathmentor.aibackend.repository.UserRepository;
import com.mathmentor.aibackend.service.UserService;

import lombok.RequiredArgsConstructor;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
public class UserController {

    private final UserService userService;

    private final UserRepository userRepository;


    // =========================================================
    // GET CURRENT USER
    // =========================================================
    //
    // GET /api/users/me
    //
    // Returns the currently authenticated user's profile.
    //
    // =========================================================

    @GetMapping("/me")
    public ResponseEntity<UserResponse> getCurrentUser() {

        Long userId =
                getAuthenticatedUserId();

        UserResponse response =
                userService.getUserById(
                        userId
                );

        return ResponseEntity.ok(
                response
        );
    }


    // =========================================================
    // UPDATE CURRENT USER
    // =========================================================
    //
    // PUT /api/users/me
    //
    // If email is changed:
    //
    //     emailVerified = false
    //     OTP is sent to the new email
    //
    // =========================================================

    @PutMapping("/me")
    public ResponseEntity<UserResponse> updateCurrentUser(
            @RequestBody UpdateUserRequest request
    ) {

        Long userId =
                getAuthenticatedUserId();

        UserResponse response =
                userService.updateUser(
                        userId,
                        request
                );

        return ResponseEntity.ok(
                response
        );
    }


    // =========================================================
    // UPDATE CURRENT USER LANGUAGE
    // =========================================================
    //
    // PATCH /api/users/me/language
    //
    // =========================================================

    @PatchMapping("/me/language")
    public ResponseEntity<UserResponse> updateCurrentUserLanguage(
            @RequestBody LanguageUpdateRequest request
    ) {

        Long userId =
                getAuthenticatedUserId();

        UserResponse response =
                userService.updateLanguage(
                        userId,
                        request
                );

        return ResponseEntity.ok(
                response
        );
    }


    // =========================================================
    // DELETE CURRENT USER
    // =========================================================
    //
    // DELETE /api/users/me
    //
    // =========================================================

    @DeleteMapping("/me")
    public ResponseEntity<String> deleteCurrentUser() {

        Long userId =
                getAuthenticatedUserId();

        userService.deleteUser(
                userId
        );

        return ResponseEntity.ok(
                "Account deleted successfully."
        );
    }


    // =========================================================
    // GET USER BY ID
    // =========================================================
    //
    // GET /api/users/{userId}
    //
    // Intended for teacher/admin management and reporting.
    //
    // =========================================================

    @GetMapping("/{userId}")
    public ResponseEntity<UserResponse> getUserById(
            @PathVariable Long userId
    ) {

        UserResponse response =
                userService.getUserById(
                        userId
                );

        return ResponseEntity.ok(
                response
        );
    }


    // =========================================================
    // UPDATE USER BY ID
    // =========================================================
    //
    // PUT /api/users/{userId}
    //
    // Intended for teacher/admin management.
    //
    // =========================================================

    @PutMapping("/{userId}")
    public ResponseEntity<UserResponse> updateUser(
            @PathVariable Long userId,
            @RequestBody UpdateUserRequest request
    ) {

        UserResponse response =
                userService.updateUser(
                        userId,
                        request
                );

        return ResponseEntity.ok(
                response
        );
    }


    // =========================================================
    // UPDATE USER LANGUAGE BY ID
    // =========================================================
    //
    // PATCH /api/users/{userId}/language
    //
    // Intended for teacher/admin management.
    //
    // =========================================================

    @PatchMapping("/{userId}/language")
    public ResponseEntity<UserResponse> updateUserLanguage(
            @PathVariable Long userId,
            @RequestBody LanguageUpdateRequest request
    ) {

        UserResponse response =
                userService.updateLanguage(
                        userId,
                        request
                );

        return ResponseEntity.ok(
                response
        );
    }


    // =========================================================
    // ENABLE USER
    // =========================================================
    //
    // PATCH /api/users/{userId}/enable
    //
    // Intended for teacher/admin management.
    //
    // =========================================================

    @PatchMapping("/{userId}/enable")
    public ResponseEntity<UserResponse> enableUser(
            @PathVariable Long userId
    ) {

        UserResponse response =
                userService.updateUserStatus(
                        userId,
                        true
                );

        return ResponseEntity.ok(
                response
        );
    }


    // =========================================================
    // DISABLE USER
    // =========================================================
    //
    // PATCH /api/users/{userId}/disable
    //
    // Intended for teacher/admin management.
    //
    // =========================================================

    @PatchMapping("/{userId}/disable")
    public ResponseEntity<UserResponse> disableUser(
            @PathVariable Long userId
    ) {

        UserResponse response =
                userService.updateUserStatus(
                        userId,
                        false
                );

        return ResponseEntity.ok(
                response
        );
    }


    // =========================================================
    // DELETE USER BY ID
    // =========================================================
    //
    // DELETE /api/users/{userId}
    //
    // Intended for teacher/admin management.
    //
    // =========================================================

    @DeleteMapping("/{userId}")
    public ResponseEntity<String> deleteUser(
            @PathVariable Long userId
    ) {

        userService.deleteUser(
                userId
        );

        return ResponseEntity.ok(
                "User deleted successfully."
        );
    }


    // =========================================================
    // GET ALL USERS
    // =========================================================
    //
    // GET /api/users
    //
    // This method currently uses UserRepository directly because
    // the current UserService does not contain a getAllUsers()
    // method.
    //
    // Later, we can move this logic into UserService so that the
    // controller depends only on the service layer.
    //
    // =========================================================

    @GetMapping
    public ResponseEntity<List<UserResponse>> getAllUsers() {

        List<UserResponse> users =
                userRepository
                        .findAll()
                        .stream()
                        .map(this::mapToResponse)
                        .toList();

        return ResponseEntity.ok(
                users
        );
    }


    // =========================================================
    // GET AUTHENTICATED USER ID
    // =========================================================

    private Long getAuthenticatedUserId() {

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


        String email =
                authentication
                        .getName()
                        .trim()
                        .toLowerCase();


        return userRepository
                .findByEmail(email)
                .map(User::getId)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Authenticated user not found"
                        )
                );
    }


    // =========================================================
    // USER ENTITY -> RESPONSE
    // =========================================================

    private UserResponse mapToResponse(
            User user
    ) {

        String firstName = "";

        String lastName = "";


        if (user.getName() != null &&
                !user.getName().trim().isEmpty()) {

            String[] parts =
                    user.getName()
                            .trim()
                            .split(
                                    "\\s+",
                                    2
                            );


            firstName =
                    parts[0];


            if (parts.length > 1) {

                lastName =
                        parts[1];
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