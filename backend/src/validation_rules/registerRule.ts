import { body } from "express-validator";

const registerValidationRules = [
    body('name').exists({checkFalsy:true,checkNull:true}).withMessage('name is missing')
    .isLength({max:40,min:5}).withMessage('name should be between 5 and 40 characters'),
    body('email').exists({checkFalsy:true,checkNull:true}).withMessage('email is missing')
    .isEmail().withMessage('incorrect email format'),
    body('password').exists({checkFalsy:true,checkNull:true}).withMessage('password is missing')
    .isLength({max:15,min:8}).withMessage('password should be between 8 and 20 characters'),
];
export default registerValidationRules;