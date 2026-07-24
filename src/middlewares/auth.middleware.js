import {User} from "../models/user.models.js"
import { ApiError } from "../utils/api-errors.js";
import { asyncHandler } from "../utils/async-handler.js";
import {ProjectMember} from "../models/projectmembers.models.js";
import { Project } from "../models/project.models.js";
import mongoose from "mongoose";

import jwt from "jsonwebtoken";


export const verifyJWT = asyncHandler(async (req, res, next) => {
    try {
        const token = req.cookies?.accessToken || req.header("Authorization")?.replace("Bearer ", "");

        if(!token){
            throw new ApiError(401, "Unauthorized");
        }

        const decodedToken = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);

        req.user = await User.findById(decodedToken._id).select(
            "-password -refreshToken -emailVerifyToken -emailVerifyExpiry"
        );

        next();
    } catch (error) {
        throw new ApiError(401, "Unauthorized");
    }
});

export const authorizedRoles= (...roles) => {
    return (req, res, next) => {
        if (!roles.includes(req.user.role)) {
            throw new ApiError(403, "Forbidden");
        }
        next();
    }
}

export const validateProjectPermission = (...roles) => {
    return asyncHandler(async (req, res, next) => {
        const { projectId, userId } = req.params;
        const currentUserId = userId || req.user?._id;
        const user = await User.findById(currentUserId);
        if (!user) {
            throw new ApiError(404, "User not found");
        }
        const projectMember = await ProjectMember.findOne({
            user: new mongoose.Types.ObjectId(user._id),
            project: new mongoose.Types.ObjectId(projectId),
        });
        if (!projectMember) {
            throw new ApiError(404, "Project member not found");
        }
        const project = await Project.findById(projectId);
        if (!project) {
            throw new ApiError(404, "Project not found");
        }
        const givenRoles = projectMember?.role;


        req.user.role = givenRoles;
        

        
        const flatRoles = roles.flat();
        if (!flatRoles.includes(givenRoles) && project.createdBy.toString() !== req.user._id.toString()) {
            throw new ApiError(403, "Forbidden");
        }
        next();
    })
}