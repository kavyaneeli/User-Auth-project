import {Link ,useNavigate} from "react-router-dom";
import {useAuth } from "../context/AuthContext"

function Navbar(){
    const auth = useAuth();
    const navigate = useNavigate();

    const handleLogout =()=>{
        auth.logout();
        navigate("/login");
    }

    return(
        <nav className ="navbar">
            <h2>Auth Demo</h2>
            <div className="nav-links">
                <Link to="/">Home</Link>
                <Link to ="/">Auth Demo</Link>

                {auth.user?(<>
                <Link to="/dashboard">Dashboard</Link>
                <span>Welcome ,{auth.user}</span>
                <button onClick ={handleLogout}>Logout</button></>
                ) :(
                    <Link to="/login">Login</Link>
                )}
            </div>
        </nav>
    )
}
export default Navbar;