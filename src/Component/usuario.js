import { useState } from "react";

import Formulario from "./formulario";
import Lista from "./lista-usuario";

function Usuario() {

    const [usuarios, setUsuarios] = useState([]);

    const agregarUsuario = (usuario) => {
        setUsuarios([...usuarios, usuario]);
    };

    const eliminarUsuario = (index) => {
        const nuevos = usuarios.filter((_, i) => i !== index);

        setUsuarios(nuevos);
    };

    return (
        <div>
            <h2>Filtro de usuario</h2>

            <Formulario agregarUsuario={agregarUsuario} />

            <Lista
                usuarios={usuarios}
                eliminarUsuario={eliminarUsuario}
            />
        </div>
    );
}
export default Usuario;