import { useState } from "react";

function Register(){
    const [nombre, setNombre] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    async function guardar(e){
        e.preventDefault();
        const respuesta = await fetch("http://localhost:4000/api/register", {
            method: "POST",
            headers: {"Content-Type":"application/json"},
            body:JSON.stringify({nombre, email, password})
        })
        const data=await respuesta.json();
        console.log(data);
    }
return(
    <form onSubmit={guardar}>
        <h2>Register</h2>
        <input type="text" placeholder="nombre" onChange={(event)=>setNombre(event.target.value)} required/>
        <input type="email" placeholder="emai" onChange={(event)=>setEmail(event.target.value)} required/>
        <input type="text" placeholder="password" onChange={(event)=>setPassword(event.target.value)} required/>
        <button type="submit">Register</button>
    </form>
)
}   

export default Register;