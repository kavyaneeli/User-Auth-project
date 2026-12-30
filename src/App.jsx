import {Routes , Route} from "react-router-dom";
import {AuthProvider}from "./assets/context/AuthContext.jsx"
import Navbar from "./assets/Components/Navbar";
import RequireAuth from "./assets/Components/RequireAuth";
import Home from "./assets/Components/Pages/Home";
import Login from "./assets/Components/Pages/Login";
import Dashboard from "./assets/Components/Pages/Dashboard";
import NotFound from "./assets/Components/Pages/NotFound";

function App(){
  return(
    <AuthProvider>
      <Navbar/>
      <Routes>
        <Route path="/" element={<Home />}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/dashboard" element={<RequireAuth><Dashboard/></RequireAuth>}/>
        <Route path="*" element ={<NotFound/>}/>
      </Routes>
    </AuthProvider>
  );
}
export default App;