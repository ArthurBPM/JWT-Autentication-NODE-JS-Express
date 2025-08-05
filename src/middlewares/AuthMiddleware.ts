import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken"
import { userRepository } from "../repositories/UserRepository";

type JwtPayload = {
    id: number;
    roles: string[];
};

export const authMiddleware = async (req: Request, res: Response, next: NextFunction) => {
    const authorization = req.headers.authorization;

    if (authorization) {
        const token = authorization.split(' ')[1];

        try {
            const decoded = jwt.verify(token, process.env.JWT_SECRET ?? '') as JwtPayload;

            const user = await userRepository.findOne({
                where: { id: decoded.id }
            });

            if (user) {
                const { password: _, ...userData } = user;
                req.user = userData;
                return next();
            } else {
                return res.status(401).json({ message: "Unauthorized User" });
            }

        } catch (error) {
            return res.status(401).json({ message: "Invalid Token" });
        }
    } else {
        return res.status(401).json({ message: "Token Missing" });
    }
};
