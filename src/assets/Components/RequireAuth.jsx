import { Navigate , useLocation } from "react-router-dom";
import {useAuth}from "../context/AuthContext.jsx";

function RequireAuth({children}){
    const auth = useAuth();
    const location = useLocation();

    if(!auth.user){
        return(
            <Navigate 
            to="/login"
            state= {{path:location.pathname}}
            replace/>
        );
    }


return children;
}

export default RequireAuth;
