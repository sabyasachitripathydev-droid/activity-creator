import express from 'express';
import cors from 'cors';
const app = express();
app.use(express.json());
app.use(cors({
    //for dev
    origin:"*",
    methods:['GET','POST','PUT','DELETE','OPTIONS'],
    credentials:false
    //for prod
    /* origin:[
        'http://localhost:5173',//or your forntend's domain        
    ],
    methods:['GET','POST','PUT','DELETE','OPTIONS'],
    credentials:false */    
}));
export default app;