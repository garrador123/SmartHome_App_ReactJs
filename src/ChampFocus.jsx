import { useRef } from "react"
export function ChampFocus() {
const inputRef = useRef(null) // Étape 1
function donnerFocus() {
inputRef.current.focus() // Étape 3
}
return (
<>
<input ref={inputRef} type="text" placeholder="Votre nom" /> {/* Étape 2 */}
<button onClick={donnerFocus}>Donner le focus</button>
</>
)
}