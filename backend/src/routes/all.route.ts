import express from 'express';
import type { NextFunction, Request, Response } from 'express';
import bcrypt from 'bcrypt';
const allRouter = express.Router();
import { loginValidationRules } from '../validation_rules/loginRule.js';
import type { CreateActivityDto, LoginDto, RegisterDto } from '../dto/all.dto.js';
import { checkUserByEmail, createActivity, createUser, getActivities } from '../services/all.service.js';
import { createToken } from '../utils/token.utils.js';
import type { TokenData } from '../interfaces/all.interface.js';
import { isCorrectPassword } from '../utils/password.utils.js';
import registerValidationRules from '../validation_rules/registerRule.js';
import validateRequest from '../middlewares/validateRequests.middleware.js';
import type { UserCreationAttributes } from '../database/models/user.js';
import authenticate from '../middlewares/authenticate.middleware.js';
import { createActivityValidationRule } from '../validation_rules/createActivityRule.js';
import type { ActivityCreationAttributes } from '../database/models/activity.js';
import { io } from '../server.js';
allRouter.get('/health',async function(req:Request,res:Response){
    res.status(200).json({
        error:false,
        message:"health checkup done successfully, application backend is reachable"
    });
});
allRouter.post('/login',loginValidationRules,validateRequest,async function(req:Request,res:Response,next:NextFunction){
    try{
        const input = req.body as LoginDto;
        const userData = await checkUserByEmail(input.email);
        if(!userData) throw new Error('user not found');
        if(!await isCorrectPassword(userData.password,input.password)){
            throw new Error('authentication failed');
        }
        const accessTokenData:TokenData = {
            email:userData.email,
            id:userData.id,
            expiry:'15m',
            type:'loginaccesstoken'

        };
        const accessToken =  createToken(accessTokenData);
        const refreshTokenData:TokenData = {
            email:userData.email,
            id:userData.id,
            expiry:'7d',
            type:'loginrefreshtoken'

        };
        const refreshToken =  createToken(refreshTokenData);
        return res.status(200).json({
            error:false,
            message:'logged in!',
            data:{ accessToken,refreshToken }
        });
    }catch(err){
        next(err);
    }    
});
allRouter.post('/register',registerValidationRules,validateRequest,async function(req:Request,res:Response,next:NextFunction){
    try{
        const input = req.body as RegisterDto;
        const hashedPassword = await bcrypt.hash(input.password,10);
        const userData:UserCreationAttributes = {
            email:input.email,
            name:input.name,
            password:hashedPassword,
            is_active:true,
        };
        await createUser(userData);
        return res.status(201).json({
            error:false,
            message:'user created!'
        });
    }catch(err){
        next(err);
    };
});
allRouter.get('/dashboard',authenticate,async (req:Request,res:Response,next:NextFunction) => {
    try{
        const activityData = await getActivities();
        return res.status(200).json({
            error:false,
            message:"activities fetched",
            data:activityData
        });
    }catch(err){
        next(err);
    }    
});
allRouter.post('/activity',createActivityValidationRule,authenticate,async(req:Request,res:Response,next:NextFunction)=>{
    try{
        const input = req.body as CreateActivityDto;
        const userId = req.user?.id;
        if(!userId) throw new Error('invalid user');
        const activityData:ActivityCreationAttributes = {
            user_id:userId,
            heading:input.heading,
            content:input.content
        };
        await createActivity(activityData);
        const updatedActivities = await getActivities();
        io.emit('dashboard:activities',updatedActivities);
        return res.status(201).json({
            error:false,
            messgae:"activity created successfully"
        });
    }catch(err){
        next(err);
    }
});
export default allRouter;