import type { NextFunction, Request, Response } from "express";
import type { TokenData } from "../interfaces/all.interface.js";
import { verifyToken } from "../utils/token.utils.js";

const authenticate = async (req:Request,res:Response,next:NextFunction) => {
    try{        
        const authData = req.headers.authorization;
        if(!authData || !authData?.startsWith('Bearer ')) throw new Error('token missing');
        const token = authData.split(' ')[1];
        if(!token) throw new Error('token missing');
        const tokenData:TokenData = verifyToken(token);
        req.user = {
            id:tokenData.id,
            email:tokenData.email
        }
        next();        
    }catch(err){
        throw err;
    }    
}
export default authenticate;