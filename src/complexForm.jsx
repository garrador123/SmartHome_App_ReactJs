import { useState } from "react";

export function ComplexForm(){
    const[formData,setFormData] = useState({
        nom: '',
        email: '',
        age: '',
        motDePass: ''
    });
    const handleChange = (e) => {
        const {name , value} = e.target;
        setFormData({
            ...formData,
            [name]: value
        });
    };
    const handleSubmit = (e) =>{
        e.preventDefault();
        console.log('donnees de formulaire:' , formData);
    };
    return(
        <form onSubmit={handleSubmit}>
            <label>Nom:</label>
            <input type="text" name="nom" value={formData.nom} onChange={handleChange} />
            <br />
            <label>Email:</label>
            <input type="email" name="email" value={formData.email} onChange={handleChange} />
            <br />
            <label>age:</label>
            <input type="number" name="age" value={formData.age} onChange={handleChange} />
            <br />
            <label>mot de passe:</label>
            <input type="password" name="motDePass" value={formData.motDePass} onChange={handleChange} />
            <br />
            <button type="submit">submit</button>
        </form>

    )
}