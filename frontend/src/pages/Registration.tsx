import { useNavigate } from "react-router-dom";
import React, { useState } from "react";
export function Registration(){
    const [name,setName] = useState('');
    const [email,setEmail] = useState('');
    const [password,setPassword] = useState('');
    const navigate = useNavigate();
    const register = async (e:React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if(!name || !email || !password){
            alert('name or email or password cannot be empty');
            navigate('/');
            return;
        }
        if(password.length > 15 || password.length < 8){
            alert('password must be between 8 to 15 characters');
            navigate('/');
            return;
        }
        try{
            const payload = {name,email,password};
            const response =await fetch('http://localhost:3000/register',{
                method:"POST",
                headers:{
                    "Content-Type":"application/json"
                },
                body:JSON.stringify(payload)
            });
            if(!response.ok){
                const error = await response.json();
                throw new Error(error.message || "registration failed");
            }
            alert('your profile is successfully registerd, please login');
            navigate('/login');
        }catch(err){
            alert((err as Error).message);
            navigate('/');
        }            
        
    }
    return <div className="dashboardPage">
        <div className="headingSection">Registration</div>
        <form onSubmit={register}>
            <div className="inputSection">
                <label htmlFor="name">name</label>
                <input type="text" name="name" id="name" value={name} onChange={(e)=>setName(e.target.value)}/>
            </div>
            <div className="inputSection">
                <label htmlFor="email">Email</label>
                <input type="email" name="email" id="email" value={email} onChange={(e)=>setEmail(e.target.value)}/>
            </div>
            <div className="inputSection">
                <label htmlFor="password">Code</label>
                <input type="password" name="password" id="password" value={password} onChange={(e)=>setPassword(e.target.value)}/>
            </div>
            <div className="buttonSection">
                <button type="submit">Register</button>
            </div>
        </form>        
    </div>
}