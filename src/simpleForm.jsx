import { useState } from "react";
export function SimpleForm(){
    const [nom,setNom] = useState('');
    const [email,setEmail] = useState('');

    const handleSubmit = (e) =>{
        e.preventDefault();
        console.log(`nom: ${nom}, Email: ${email}`);

    };
    return (
        <form onSubmit={handleSubmit}>
            <label>Nom:</label>
            <input type="text" value ={nom} onChange={(e)=>setNom(e.target.value)} />
            <br />
            <label>Email:</label>
            <input type="email" value ={email} onChange={(e)=>setEmail(e.target.value)} />
            <br />
            <button type="submit">submit</button>
        </form>
    )

}
