import { useState } from "react";
import { useNavigate } from "react-router-dom";

export function Login(){    
        const [email,setEmail] = useState('');
        const [password,setPassword] = useState('');
        const navigate = useNavigate();
        const login = async (e:React.FormEvent<HTMLFormElement>) => {
            e.preventDefault();
            if(!email || !password){
                alert('email or password cannot be empty');
                navigate('/login');
                return;
            }
            if(password.length > 15 || password.length < 8){
                alert('password must be between 8 to 15 characters');
                navigate('/login');
                return;
            }
            try{
                const payload = {email,password};
                const response =await fetch('http://localhost:3000/login',{
                    method:"POST",
                    headers:{
                        "Content-Type":"application/json"
                    },
                    body:JSON.stringify(payload)
                });
                if(!response.ok){
                    const error = await response.json();
                    throw new Error(error.message+"("+error.details+")" || "login failed");
                }
                const res = await response.json();
                const accessToken = res.data.accessToken;
                const refreshToken = res.data.refreshToken;
                localStorage.setItem('accessToken',accessToken);
                localStorage.setItem('refreshToken',refreshToken);
                alert('your profile is successfully logged in, redirecting to dashboard');
                navigate('/dashboard');
            }catch(err){
                alert((err as Error).message);
                navigate('/');
            }            
            
        }
        return <div className="dashboardPage">
            <div className="headingSection">Login</div>
            <form onSubmit={login}>               
                <div className="inputSection">
                    <label htmlFor="email">Email</label>
                    <input type="email" name="email" id="email" value={email} onChange={(e)=>setEmail(e.target.value)}/>
                </div>
                <div className="inputSection">
                    <label htmlFor="password">Code</label>
                    <input type="password" name="password" id="password" value={password} onChange={(e)=>setPassword(e.target.value)}/>
                </div>
                <div className="buttonSection">
                    <button type="submit">Login</button>
                </div>
            </form>        
        </div>
}