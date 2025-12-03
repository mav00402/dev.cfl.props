export default function PropHijo2({funcionCambia}){
    let valorColor = "";
    function gestionColores(valorRadio){
        valorColor = valorRadio;
        console.log(valorRadio)
    }
    return(
        <div className="bg-blue-300 border-1 border-black">
            <h2>Componente Hijo 2</h2>
            <p>Valor de la variable color en hijo: </p>
            <form>
            
            <input type="radio" name="colores" value={"rojo"} onChange={(e) =>gestionColores(e.target.value)}></input>
                <label>Rojo</label>
            
            <input type="radio" name="colores" value={"azul"} onChange={(e) =>gestionColores(e.target.value)}></input>
                <label>Azul</label>
        
            <input type="radio" name="colores" value={"amarillo"} onChange={(e) =>gestionColores(e.target.value)}></input>
                <label>Amarillo</label>

            <input type="radio" name="colores" value={"verde"} onChange={(e) =>gestionColores(e.target.value)}></input>
                <label>Verde</label>

            </form>

    
        </div>
    )
        
}