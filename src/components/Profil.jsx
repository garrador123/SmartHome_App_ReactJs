import { Navigate, useParams } from 'react-router-dom';

export default function Profil() {
  const { id } = useParams();

  if (id === '10') {
    return <Navigate to="/" replace />;
  }

  return (
    <main className="simple-page">
      <h1>Page de Profil : {id}</h1>
    </main>
  );
}
