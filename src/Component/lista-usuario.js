function ListaUsuario ({ usuarios, eliminarUsuario}) {

    if( usuarios.length === 0 ) {
        return <p> No hay usuarios registrados </p>; 
    }
    return (
        <ul> 
            {usuarios.map((user, index) => (
                <li key= {index}>
                    {user.nombre} = {user.edad}años 
                    <button onClick= {() => eliminarUsuario (index)}>
                        Eliminar 
                    </button> 
                </li>
            ))}
        </ul> 
    );  
}
export default ListaUsuario; 