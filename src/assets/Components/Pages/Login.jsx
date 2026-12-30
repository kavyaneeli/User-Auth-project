import { useState , useEffect} from "react";
import {useAuth} from "../../context/AuthContext.jsx";
import {useNavigate ,useLocation} from "react-router-dom";

function Login(){
    const [name , setName] =useState("");

    const auth =useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const redirectPath= location.state?.path|| "/";
    useEffect(()=>{
        if(auth.user){
            navigate("/dashboard",{replace: true});
        }
        } ,[auth.user , navigate]);
        const handleLogin =()=>{
            if(name.trim()=== ""){
                alert("Please enter your name");
                return;
            }
            auth.login(name.trim());
            navigate(redirectPath, {replace:true});
        };
        return(
            <div className="login-container">
                <h1> Welcome to Auth Demo</h1>
                <input type ="text" placeholder="Enter your name" value={name} onChange={(e)=>setName(e.target.value)}/>
                <button onClick={handleLogin}>Login</button>

                
            </div>
        );

    
}
export default Login;