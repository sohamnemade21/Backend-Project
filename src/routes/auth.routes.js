import { Router } from "express";
import {
    registerUser,
    login,
    logoutUser,
    getCurrentUser,
    verifyEmail,
    resendEmailVerification,
    refreshAccessToken,
    forgotPasswordRequest,
    resetForgotPaswordRequest,
    changeCurrentPassword
} from "../controllers/auth.controllers.js";

import { upload } from "../middlewares/multer.middlewares.js";
import { validate } from "../middlewares/validator.middleware.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";

import {
    UserRegisterValidator,
    userLoginValidator,
    userVerifyEmailValidator,
    userForgotPasswordValidator,
    userResetPasswordValidator,
    userChangeCurrentPasswordValidator
} from "../validators/index.js";

const router = Router();

// Register
router.route("/register").post(
    upload.single("avatar"),
    validate(UserRegisterValidator()),
    registerUser
);

// Login
router.route("/login").post(
    validate(userLoginValidator()),
    login
);

// Logout
router.route("/logout").post(
    verifyJWT,
    logoutUser
);

// Current User
router.route("/current-user").get(
    verifyJWT,
    getCurrentUser
);

// Verify Email
router.route("/verify-email/:verificationToken").get(
    validate(userVerifyEmailValidator()),
    verifyEmail
);

// Resend Verification Email
router.route("/resend-verification-email").post(
    verifyJWT,
    resendEmailVerification
);

// Refresh Token
router.route("/refresh-token").post(
    refreshAccessToken
);

// Forgot Password
router.route("/forgot-password").post(
    validate(userForgotPasswordValidator()),
    forgotPasswordRequest
);

// Reset Password
router.route("/reset-password/:resetToken").post(
    validate(userResetPasswordValidator()),
    resetForgotPaswordRequest
);

// Change Password
router.route("/change-password").post(
    verifyJWT,
    validate(userChangeCurrentPasswordValidator()),
    changeCurrentPassword
);

export default router;