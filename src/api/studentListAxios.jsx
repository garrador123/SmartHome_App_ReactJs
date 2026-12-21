import { useEffect, useState } from 'react';
import axios from 'axios';

function StudentListAxios() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const axiosStudents = async () => {
      try {
        const response = await axios.get('http://localhost:3001/students');
        setStudents(response.data);
      } catch (error) {
        console.error("Erreur lors de l'appel API :", error);
      } finally {
        setLoading(false);
      }
    };

    axiosStudents();
  }, []);

  if (loading) return <p>Chargement des données...</p>;

  return (
    <div>
      <h1>Liste des étudiants (axios)</h1>
      {students.map(student => (
        <div key={student.id}>
          <p>Nom: {student.name}</p>
          <p>Âge: {student.age}</p>
        </div>
      ))}
    </div>
  );
}

export default StudentListAxios;
