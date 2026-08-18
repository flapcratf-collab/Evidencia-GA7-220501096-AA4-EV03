import {useState} from "react";
function Formulario ({agregarUsuario}) {

    const [nombre, setNombre] = useState (""); 
    const [edad, setEdad] = useState (""); 
    const manejarSubmit = (e) => {
        e.preventDefault (); 

        if (nombre === "" || edad === "") {
            alert ("todos los campos son olbligatorios")
            return; 
        }

        agregarUsuario ({nombre , edad});

        setNombre ("");
        setEdad ("");
    };
    return (
        <form onSubmit = {manejarSubmit}> 

        <input
        type= "text"
        placeholder="Nombre"
        value= {nombre}
        onChange ={(e) => setNombre (e.target.value)}  
        />
        <input
        type= "number"
        placeholder = "Edad"
        value= {edad}
        onChange={(e) => setEdad(e.target.value)}
        />
        <button type="submit" style={{marginLeft: "10px"}}> 
         Guardar 
        </button>
     
        </form>      
   ) ; 
} 

 export default Formulario;        
