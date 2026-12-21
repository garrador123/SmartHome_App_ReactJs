import { useReducer } from "react";

function reducer(state,action){
    switch (action.type){
        case "increment":
            return state + 1
        case "decrement":
            return state - 1
        case "reset":
            return 0
        case "+5":
            return state + action.value

        default :
            return state
    }
}
export function Compteur(){
    const [count,dispatch] = useReducer(reducer,0)
    return (
        <>
        <p>valeur: {count}</p>
        <button onClick={()=> dispatch({type:"increment"})}>+1</button>
        <button onClick={()=> dispatch({type:"decrement"})}>-1</button>
        <button onClick={()=> dispatch({type:"reset"})}>Reset</button>
        {/* payload */}
        <button onClick={()=> dispatch({type:"+5", value : 5})}>+5</button>
        {/* payload */}
        </>
    )
}
