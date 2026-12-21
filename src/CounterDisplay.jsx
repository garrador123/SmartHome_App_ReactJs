import { use } from "react"
import { CounterContext } from "./CounterContext"
export function CounterDisplay() {
const { count } = use(CounterContext)
return <div>{count}</div>
}