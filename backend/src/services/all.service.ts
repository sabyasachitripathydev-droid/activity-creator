import { db } from "../database/index.js"
import type { ActivityAttributes, ActivityCreationAttributes } from "../database/models/activity.js";
import type { UserAttributes, UserCreationAttributes } from "../database/models/user.js";

export const checkUserByEmail = async (email:string):Promise<UserAttributes> => {
    const userData = await db.User.findOne({
        where:{email}
    });
    if(!userData) throw new Error('no user found with the given email');
    return userData;
}
export const createUser = async (userData:UserCreationAttributes):Promise<boolean> => {
    try{
        await db.User.create(userData);
        return true;
    }catch(err){
        throw err;
    }
}
export const createActivity =  async (activityData:ActivityCreationAttributes):Promise<boolean>=>{
    try{
        await db.Activity.create(activityData);
        return true;
    }catch(err){
        throw err;
    }
}
export const getActivities = async ():Promise<ActivityAttributes[]> => {
    try{
        const activityData = await db.Activity.findAll({attributes:{exclude:['createdAt','updatedAt','deletedAt']},include:{model:db.User,as:"user",attributes:{exclude:['createdAt','updatedAt','deletedAt']}}});
        return activityData;
    }catch(err){
        throw err;
    }
}