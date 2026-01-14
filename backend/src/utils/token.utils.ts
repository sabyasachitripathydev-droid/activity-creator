import jwt from 'jsonwebtoken'
import type { TokenData } from '../interfaces/all.interface.js'
export const createToken = (tokenData:TokenData) => {
    try{
        return jwt.sign(tokenData,'secret',{expiresIn:tokenData.expiry} as jwt.SignOptions);
    }catch(err){
        throw new Error('unable to generate token');
    }        
}
export const verifyToken = (token:string):TokenData => {
    try{
        return jwt.verify(token,'secret') as TokenData;
    }catch(err){
        throw new Error('invalid or expired token');
    }    
}