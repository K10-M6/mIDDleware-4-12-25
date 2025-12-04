import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login(){
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate=useNavigate();
    async function guardar(e){
        const respuesta = await fetch("http://localhost:4000/api/Login", {
            method: "POST",
            headers: {"Content-Type":"application/json"},
            body:JSON.stringify({email, password})
        })
        const data=await respuesta.json();
        console.log(data);
        navigate("/prueba")
    }
return(
    <form onSubmit={guardar}>
        <h2>Login</h2>
        <input type="text" placeholder="emai" onChange={(event)=>setEmail(event.target.value)} required/>
        <input type="text" placeholder="password" onChange={(event)=>setPassword(event.target.value)} required/>
        <button type="submit">Register</button>
    </form>
)
}   

export default Login;