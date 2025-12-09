
import { Children, createContext, useContext } from "react";
import { useState } from "react";
//crear contexto
const AuthContext= createContext()

//chisldren es todo lo que está dentro del auth
export const AuthPro = ({children}) =>{
    const [token, setToken] = useState(null);
    const [nombre, setNombre]=useState("")
 const guardarToken=(tk/*recibir Token Login*/)=>{
    setToken(tk)
 }

 const guardarnombre=(name)=>{
    setNombre(name)
 }
 return(
    <AuthContext.Provider value={{token, guardarToken, nombre, guardarnombre}}>
        {children}
    </AuthContext.Provider>
 )
}

//hook para usar el contexto
export const useAuth=()=>{
    return useContext(AuthContext)
}