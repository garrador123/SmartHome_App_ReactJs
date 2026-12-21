import { useQuery } from '@tanstack/react-query';
import axios from 'axios';

function reactQueryGetStudents() {
  return axios.get('http://localhost:3001/students').then((response) => response.data);
}

export function StudentList() {
  const { data: students, error, isLoading, isError } = useQuery({
    queryKey: ['students'],
    queryFn: reactQueryGetStudents,
  });

  if (isLoading) return <p>Chargement des données...</p>;
  if (isError) return <p>Erreur lors du chargement : {error.message}</p>;

  return (
    <div>
      <h1>Liste des étudiants (TanStack Query)</h1>
      {students.map(student => (
        <div key={student.id}>
          <p>Nom: {student.name}</p>
          <p>Âge: {student.age}</p>
        </div>
      ))}
    </div>
  );
}
