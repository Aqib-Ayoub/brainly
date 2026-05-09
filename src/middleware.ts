import type { NextFunction } from "express";
// import { JWT_PASSWORD } from "./config.js";
const JWT_PASSWORD = '123123123';
import jwt from 'jsonwebtoken';

export const userMiddleware = (req: Request, res: Response, next: NextFunction)=>{
       //@ts-ignore
    const header = req.headers['authorization'];
    const decoded =  jwt.verify(header as string, JWT_PASSWORD);
    if(decoded){
        //@ts-ignore
        req.userId = decoded.id;
        next();
    }else{
           //@ts-ignore
        res.status(403).json({
            message: 'Unauthorized'
        })
    }
}