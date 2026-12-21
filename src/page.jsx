import { CounterDisplay } from "./CounterDisplay"
import { CounterInput } from "./CounterInput"
export function Page() {
return (
<>
<CounterDisplay /> {/* plus de count={...} */}
<CounterInput /> {/* plus de setCount={...} */}
</>
)
}