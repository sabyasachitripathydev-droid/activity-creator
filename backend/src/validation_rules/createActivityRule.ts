import { body } from "express-validator";

export const createActivityValidationRule = [
    body('heading').exists({checkFalsy:true, checkNull:true}).withMessage('heading is missing'),
    body('content').exists({checkFalsy:true, checkNull:true}).withMessage('content is missing')    
];