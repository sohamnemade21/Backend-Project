import {User} from "../models/user.models.js"
import { ApiError } from "../utils/api-errors.js";
import { asyncHandler } from "../utils/async-handler.js";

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