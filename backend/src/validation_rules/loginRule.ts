import { body } from "express-validator";

export const loginValidationRules = [
    body('email').isEmail().withMessage('email is not given in proper format'),
    body('password').exists({checkFalsy:true, checkNull:true}).withMessage('password is missing')
    .isString().withMessage('password should be a string')
    .isLength({min:5,max:15}).withMessage('password should be of 5 to 15 characters'),
];