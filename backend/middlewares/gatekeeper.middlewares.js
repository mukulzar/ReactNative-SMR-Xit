import jwt from "jsonwebtoken";
import { Gatekeeper } from "../scr/modules/gatekeeper.module.js"; 

const verifyGatekeeperJwt = async (req, res, next) => {
    try {
        // Get token from cookies or Authorization header
        const token = req.cookies?.accesstoken || req.header("Authorization")?.replace("Bearer ", "");

        if (!token) {
            return res.status(401).json({ 
                message: "Unauthorized: No token provided",
                details: "Please login to access this resource"
            });
        }

        if (!process.env.ACCESS_TOKEN_SECRET) {
            throw new Error("ACCESS_TOKEN_SECRET is not defined in environment variables");
        }

        // Verify token
        const decode = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);

        // Find gatekeeper and validate
        const gatekeeper = await Gatekeeper.findById(decode._id).select("-password -refreshtoken");
        if (!gatekeeper) {
            return res.status(401).json({ 
                message: "Gatekeeper not found",
                details: "The gatekeeper associated with this token no longer exists"
            });
        }

        // Attach gatekeeper to request
        req.gatekeeper = gatekeeper;
        next();

    } catch (error) {
        console.error("Error in gatekeeper auth middleware:", error);
        
        if (error.name === 'JsonWebTokenError') {
            return res.status(401).json({ 
                message: "Invalid token",
                details: "The provided token is invalid"
            });
        }
        
        if (error.name === 'TokenExpiredError') {
            return res.status(401).json({ 
                message: "Token expired",
                details: "Please login again to get a new token"
            });
        }

        return res.status(500).json({ 
            message: "Internal Server Error",
            details: process.env.NODE_ENV === 'development' ? error.message : undefined
        });
    }
};

export { verifyGatekeeperJwt };
