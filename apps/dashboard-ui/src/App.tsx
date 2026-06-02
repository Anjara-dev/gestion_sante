function App() {
  return (
    <main>
      <h1>SmartHealth Dashboard</h1>
      <p>Interface principale pour la visualisation des données de santé.</p>
      <section>
        <h2>Statut</h2>
        <ul>
          <li>Backend Ingestion : <strong>Local</strong></li>
          <li>Analytique PySpark : <strong>En attente</strong></li>
          <li>Worker Temporal : <strong>En attente</strong></li>
        </ul>
      </section>
    </main>
  );
}

export default App;
