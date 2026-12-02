import { useAuth } from "@/context/AuthProvider";
import { Navigate, Outlet } from "react-router-dom";


const ProtectedRoutes=() => {
    const {user, isLoading}=useAuth()
    
    if (isLoading) {
        return <div>Loading...</div>
        }
    else if (!user){ 
        return <Navigate to="/" />
    }
    else return <Outlet/>

}

export default ProtectedRoutes