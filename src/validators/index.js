import { body, param } from "express-validator";
import { AvailableUserRole } from "../utils/constants.js";

const UserRegisterValidator = () => {
    return [
        body("email")
            .trim()
            .notEmpty()
            .withMessage("Email is required")
            .isEmail()
            .withMessage("Email is invalid"),

        body("username")
            .trim()
            .notEmpty()
            .withMessage("Username is required")
            .isLowercase()
            .withMessage("Username is required in lowercase")
            .isLength({ min: 3 })
            .withMessage("Username must be at least 3 characters long")
            .isLength({ max: 50 }),

        body("password")
            .trim()
            .notEmpty()
            .withMessage("Password is required"),

        body("fullName")
            .optional()
            .trim(),
    ];
};

const userLoginValidator = () => {
    return [
        body("email")
            .optional()
            .trim()
            .isEmail()
            .withMessage("Email is invalid"),

        body("password")
            .trim()
            .notEmpty()
            .withMessage("Password is required"),

        body("username")
            .optional()
            .trim(),
    ];
};

const userVerifyEmailValidator = () => {
    return [
        param("verificationToken")
            .optional()
            .trim()
            .notEmpty()
            .withMessage("Verification token is required"),
    ];
};

const userChangeCurrentPasswordValidator = () => {
    return [
        body("oldPassword")
            .trim()
            .notEmpty()
            .withMessage("Old password is required"),

        body("newPassword")
            .trim()
            .notEmpty()
            .withMessage("New password is required"),
    ];
};

const userForgotPasswordValidator = () => {
    return [
        body("email")
            .trim()
            .notEmpty()
            .withMessage("Email is required")
            .isEmail()
            .withMessage("Email is invalid"),
    ];
};

const userResetPasswordValidator = () => {
    return [
        body("password")
            .optional()
            .trim()
            .notEmpty()
            .withMessage("Password is required"),

        body("newPassword")
            .optional()
            .trim()
            .notEmpty()
            .withMessage("New password is required"),

        param("resetToken")
            .optional()
            .trim()
            .notEmpty()
            .withMessage("Reset token is required"),
    ];
};

const userUpdateAccountDetailsValidator = () => {
    return [
        body("fullName")
            .optional()
            .trim(),

        body("username")
            .optional()
            .trim()
            .isLowercase()
            .withMessage("Username is required in lowercase")
            .isLength({ min: 3 })
            .withMessage("Username must be at least 3 characters long")
            .isLength({ max: 50 }),

        body("email")
            .optional()
            .trim()
            .isEmail()
            .withMessage("Email is invalid"),
    ];
};

const userResetForgotPasswordValidator = () => {
    return [
        body("verificationToken")
            .optional()
            .trim()
            .notEmpty()
            .withMessage("Verification token is required"),

        body("password")
            .optional()
            .trim()
            .notEmpty()
            .withMessage("Password is required"),
    ];
};

const createProjectValidator = () => {
    return [
        body("name")
            .trim()
            .notEmpty()
            .withMessage("Project name is required"),

        body("description")
            .optional()
            .trim(),

        body("status")
            .optional()
            .trim(),
    ];
};  

const addMembersToProjectValidator = () => {
    return [
        body("email")
            .trim()
            .notEmpty()
            .withMessage("Email is required")
            .isEmail()
            .withMessage("Email is invalid"),

        body("role")
            .optional()
            .trim()
            .notEmpty()
            .withMessage("Role is required")
            .isIn(AvailableUserRole)    
            .withMessage("Role is Invalid") 

    ];
};  



const createprojectValidator = createProjectValidator;

export {
    UserRegisterValidator,
    userLoginValidator,
    userVerifyEmailValidator,
    userChangeCurrentPasswordValidator,
    userForgotPasswordValidator,
    userResetPasswordValidator,
    userUpdateAccountDetailsValidator,
    userResetForgotPasswordValidator,
    createProjectValidator,
    createprojectValidator,
    addMembersToProjectValidator,
};