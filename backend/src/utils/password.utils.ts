import bcrypt from 'bcrypt'
export const isCorrectPassword = async (passHash:string,inputPass:string):Promise<boolean> => {
    try{
        const isCorrect = await bcrypt.compare(inputPass,passHash);
        return isCorrect;
    }catch(err){
        throw err;
    }
}