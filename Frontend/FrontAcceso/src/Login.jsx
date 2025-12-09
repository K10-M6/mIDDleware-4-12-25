import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext"

function Login(){
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate=useNavigate();
    //////////////////
    const {guardarToken}=useAuth();
    const {guardarnombre}=useAuth();

    async function guardar(e){
        e.preventDefault();
        const respuesta = await fetch("http://localhost:4000/api/login", {
            method: "POST",
            headers: {"Content-Type":"application/json"},
            body:JSON.stringify({email, password})
        })
        const data=await respuesta.json();
        console.log(data);
        /////////////////
        guardarToken(data.token)
        guardarnombre(data.usuario.nombre)
        console.log(data.usuario.nombre)
        navigate("/prueba")
        //navigate prueba
    }
    return(
        <form onSubmit={guardar}>
            <h2>Login</h2>
            <input type="text" placeholder="emai" onChange={(event)=>setEmail(event.target.value)} required/>
            <input type="text" placeholder="password" onChange={(event)=>setPassword(event.target.value)} required/>
            <button type="submit">guardar</button>
        </form>
    )
}   

export default Login;