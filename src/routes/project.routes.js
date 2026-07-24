import { Router } from "express";
import {
    createProject,
    updateProject,
    deleteProject,
    getProjects,
    getProjectById,
    addMembersToProject,
    updateMemberRole,
    deleteMember,
    getProjectMembers,
} from "../controllers/project.controllers.js";

import { validate } from "../middlewares/validator.middleware.js";
import {
    verifyJWT,
    validateProjectPermission,
} from "../middlewares/auth.middleware.js";

import {
    createProjectValidator,
    createprojectValidator,
    addMembersToProjectValidator,
} from "../validators/index.js";

import {
    AvailableUserRole,
    UserRoleEnum,
} from "../utils/constants.js";

const router = Router();

router.use(verifyJWT);

// =======================
// Project Routes
// =======================

router
    .route("/")
    .get(getProjects)
    .post(
        validate(createprojectValidator()),
        createProject
    );

router
    .route("/:projectId")
    .get(
        validateProjectPermission(AvailableUserRole),
        getProjectById
    )
    .put(
        validateProjectPermission([
            UserRoleEnum.ADMIN,
            UserRoleEnum.MEMBER,
        ]),
        validate(createprojectValidator()),
        updateProject
    )
    .delete(
        validateProjectPermission([
            UserRoleEnum.ADMIN,
            UserRoleEnum.MEMBER,
        ]),
        deleteProject
    );

// =======================
// Project Members
// =======================

router
    .route("/:projectId/members")
    .get(getProjectMembers)
    .post(
        validateProjectPermission([
            UserRoleEnum.ADMIN,
            UserRoleEnum.MEMBER,
        ]),
        validate(addMembersToProjectValidator()),
        addMembersToProject
    );

router
    .route("/:projectId/members/:userId")
    .put(
        validateProjectPermission([
            UserRoleEnum.ADMIN,
            UserRoleEnum.MEMBER,
        ]),
        updateMemberRole
    )
    .delete(
        validateProjectPermission([
            UserRoleEnum.ADMIN,
            UserRoleEnum.MEMBER,
        ]),
        deleteMember
    );

export default router;