import type { NextFunction, Request, Response } from "express";

const errorHandler = (err:Error,req:Request,res:Response,next:NextFunction) => {
    return res.status(500).json({
        error:true,
        message:"an error has occurred",
        details:err.message
    });
}
export default errorHandler;