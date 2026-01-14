import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom"
import { socket } from "../socket";
type ActivityData = {
    id:string;
    user_id:string;
    heading:string;
    content:string;
    user:{
        id:string;
        name:string;
        email:string;
    }
}
export function Dashboard(){
    const [activities,setActivities] = useState<ActivityData[]>([]);
    const navigate = useNavigate();
    const logout = () => {
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
        navigate('/login');
    }    
    useEffect(()=>{
        socket.connect();
        const fetchActivities = async () => {
            const accessToken = localStorage.getItem('accessToken');
            const response = await fetch('http://localhost:3000/dashboard',{
                method:"GET",
                headers:{
                    "Content-Type":"application/json",
                    "Authorization":`Bearer ${accessToken}`
                }
            });
            const data = await response.json();
            if(!response.ok){            
                throw new Error(data.message+"("+data.details+")");
            }        
            const dashboardData:ActivityData[] = data.data;       
            setActivities(dashboardData);
        }
        fetchActivities();
        const updateActivities = (activityData:ActivityData[])=> {
            setActivities(activityData);
        }
        socket.on('dashboard:activities',updateActivities);
        return () => {
            socket.off('dashboard:activities',updateActivities);
            socket.disconnect();
        }
    },[]);
    return <div className="dashboardPage">
        <div className="headingSection">Activity List</div>
        <div className="activityTableSection">
            <table>
                <thead>
                    <tr>
                        <th>No.</th>
                        <th>Name</th>
                        <th>Content</th>
                        <th>Created By</th>
                    </tr>                    
                </thead>
                <tbody>
                    {activities.map((activity,index)=>(
                        <tr>
                            <td key={activity.id}>{index+1}</td>
                            <td>{activity.heading}</td>
                            <td>{activity.content}</td>
                            <td>{activity.user.name}</td>
                        </tr>
                    ))}                                        
                </tbody>
            </table>
        </div>
        <div className="buttonSection">
            <button onClick={logout}>Logout</button>
            <button onClick={()=>navigate('/activity')}>Create Activity</button>
        </div>
    </div>
}