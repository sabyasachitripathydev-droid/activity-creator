import type { NextFunction, Request, Response } from "express"
import { validationResult } from "express-validator"
const validateRequest = (req:Request,res:Response,next:NextFunction) => {
    const messages:string[] = [];
    const result = validationResult(req);
    if(result.isEmpty()) return next();
    result.array().forEach((err)=>{
        messages.push(err.msg);
    });
    return res.status(422).json({
        error:true,
        message:"validation error has occurred",
        validationErrors:messages
    });
};
export default validateRequest;