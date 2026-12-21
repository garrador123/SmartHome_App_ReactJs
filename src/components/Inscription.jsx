import { useState } from 'react';

const formulaireVide = {
  name: '',
  username: '',
};

export default function Inscription() {
  const [formData, setFormData] = useState(formulaireVide);
  const [inscrit, setInscrit] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    localStorage.setItem('name', formData.name);
    localStorage.setItem('username', formData.username);
    sessionStorage.setItem('name', formData.name);
    sessionStorage.setItem('username', formData.username);
    setInscrit(formData);
    setFormData(formulaireVide);
  };

  return (
    <main className="simple-page">
      <section className="form-section">
        <h1>Inscription</h1>

        <form onSubmit={handleSubmit}>
          <label htmlFor="name">Name</label>
          <input
            id="name"
            type="text"
            name="name"
            autoComplete="name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <label htmlFor="username">Username</label>
          <input
            id="username"
            type="text"
            name="username"
            autoComplete="username"
            value={formData.username}
            onChange={handleChange}
            required
          />

          <button type="submit">{"S'inscrire"}</button>
        </form>

        <div role="status">
          {inscrit && (
            <p className="form-success">
              Enregistré : Name = {inscrit.name}, Username = {inscrit.username}
            </p>
          )}
        </div>
      </section>
    </main>
  );
}
