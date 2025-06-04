import React, { useState } from 'react';

const AddRecipePage = () => {
  const [title, setTitle] = useState('');
  // weitere States ...

  const handleSubmit = (e) => {
    e.preventDefault();
    // API-Aufruf zum Erstellen eines neuen Rezepts
  };

  return (
    <div>
      <h2>Rezept hinzufügen</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Titel"
          value={title}
          onChange={e => setTitle(e.target.value)}
        />
        {/* Weitere Eingaben */}
        <button type="submit">Speichern</button>
      </form>
    </div>
  );
};

export default AddRecipePage;
