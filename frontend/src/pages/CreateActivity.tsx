import { useState } from "react";
import { useNavigate } from "react-router-dom";

export function CreateActivity(){    
        const [heading,setHeading] = useState('');
        const [content,setContent] = useState('');
        const navigate = useNavigate();
        const createActivity = async (e:React.FormEvent<HTMLFormElement>) => {
            e.preventDefault();
            if(!heading || !content){
                alert('heading or content cannot be empty');
                navigate('/activity');
                return;
            }
            if(content.length < 4){
                alert('content must be between of at least 8 characters');
                navigate('/login');
                return;
            }
            try{
                const accessToken = localStorage.getItem('accessToken');                
                const payload = {heading,content};
                const response =await fetch('http://localhost:3000/activity',{
                    method:"POST",
                    headers:{
                        "Content-Type":"application/json",
                        "Authorization":`Bearer ${accessToken}`
                    },
                    body:JSON.stringify(payload)
                });
                if(!response.ok){
                    const error = await response.json();
                    throw new Error(error.message+"("+error.details+")" || "activity creation failed");
                }                
                alert('activity successfully created, redirecting to dashboard');
                navigate('/dashboard');
            }catch(err){
                alert((err as Error).message);
                navigate('/');
            }            
            
        }
        return <div className="dashboardPage">
            <div className="headingSection">Create Activity</div>
            <form onSubmit={createActivity}>               
                <div className="inputSection">
                    <label htmlFor="heading">Heading</label>
                    <input type="text" name="heading" id="heading" value={heading} onChange={(e)=>setHeading(e.target.value)}/>
                </div>
                <div className="inputSection">
                    <label htmlFor="content">Content</label>
                    <textarea name="content" id="content" value={content} onChange={(e)=>setContent(e.target.value)}/>
                </div>
                <div className="buttonSection">
                    <button type="submit">Create</button>
                </div>
            </form>        
        </div>
}