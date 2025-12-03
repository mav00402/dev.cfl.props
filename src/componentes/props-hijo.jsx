export default function PropHijo(Props){
    
    return(
        <div className="bg-yellow-300 border-1 border-black">
            <h2>Componente hijo 1</h2>
            <p>nombre: {Props.nombre}</p>
            <p>modelo: {Props.modelo}</p>
        </div>
    )
}