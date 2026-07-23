import { validationResult } from "express-validator";
import { ApiError } from "../utils/api-errors.js";

/**
 * validate is a higher-order function.
 * It accepts an array of express-validator chains (the result of calling a validator function),
 * runs them, then checks the result and either calls next() or throws a 400 ApiError.
 */
const validate = (validators) => {
    return async (req, res, next) => {
        // Run all validator chains in sequence
        for (const validator of validators) {
            await validator.run(req);
        }

        const errors = validationResult(req);

        if (errors.isEmpty()) {
            return next();
        }

        const extractErrors = errors
            .array()
            .map((err) => ({ [err.path]: err.msg }));

        throw new ApiError(400, "Invalid input", extractErrors);
    };
};

export { validate };