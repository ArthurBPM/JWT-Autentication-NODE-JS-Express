import { NextFunction, Request, Response } from "express";

export const adminMiddleware = (req: Request, res: Response, next: NextFunction) => {
    const user = req.user;

    if (!user) {
        return res.status(401).json({ message: "Unauthorized" });
    }

    if (!user.roles || !user.roles.includes("ADMIN")) {
        return res.status(403).json({ message: "Access denied: Admins only" });
    }

    return next();
};
