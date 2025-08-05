import { Request, Response, NextFunction } from "express";
import { ApiErrors } from "../helpers/api-errors";

export const errorMiddleware = (err: Error & Partial<ApiErrors>, req: Request, res: Response, next: NextFunction) => {
    const statusCode = err.statusCode || 500
    const message = err.message || "The server Has Encontered an Eunexpected Error"
    return res.status(statusCode).json({message})
}