import {useAuth } from "../../context/AuthContext.jsx";
import {useLocation ,useNavigate} from "react-router-dom";

function Dashboard(){
    const auth= useAuth();
    const location =useLocation();
    const navigate = useNavigate();

    const handleLogout =()=>{
        auth.logout();
        navigate("/login");
    };

    return (
        <div className ="dashboard">
            <h1>Dashboard</h1>
            <br/>
            <h2>Welcome, {auth.user}</h2>
            <br/>
            <p>You are successfully logged in...</p>
            <br/>
            <p>Current page: {location.pathname}</p>
            <button onClick ={handleLogout}>Sign Out</button>
        </div>
    )
}
export default Dashboard;