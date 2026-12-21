import {useCompteur} from "./useCompteur"

function Compteur1(){
    const{compteur , incrementer} = useCompteur()
    return (
        <>
        <h3>compteur1</h3>
        <p>{compteur}</p>
        <button onClick={incrementer}>incrementer</button>
        </>
    )
} 
export default Compteur1