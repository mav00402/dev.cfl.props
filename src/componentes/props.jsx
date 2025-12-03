import { useState } from "react"
import PropHijo from "./props-hijo"
import PropHijo2 from "./props-hijo-2";

export default function Props(){
    const [color, setColor] = useState("");
    return(

    <div>
        <h2>Paso de informacion y manejo de variables</h2>
        <p>Props es la abreviacion de propiedades, las utilizamos para pasar informacion de un componentes hacias
            sus hijos, hay Props por defecto y Props personalizados.<br></br> Los Porps por defecto los utilizamos anteriormente
            en alguna etiquetas comos src=, href=, style=, y los personalizados los definimos directamente en la etiqueta.
        </p>
        <p>Ejemplo: &lt;Componente prop1=&#123; variable &#125; prop2="valor literal" prop3=&#123; objeto &#125; /&gt;</p>
        <PropHijo nombre="Maxi" modelo="1996"/>
        <p>Valor de la variable color: {color}</p>
        <PropHijo2 funcionCambia={() => setColor}/>
    </div>
        
    )
}