import React from "react";
import { Navigate } from "react-router-dom";
type ProtectedRouteTypes = {
    children:React.ReactNode
};
export function ProtectedRoute({children}:ProtectedRouteTypes){
    const accessToken = localStorage.getItem('accessToken');
    const refreshToken = localStorage.getItem('refreshToken');
    if(!accessToken || !refreshToken){
        return <Navigate to="/login" replace/>
    }
    return <>{children}</>
}