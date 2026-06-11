import { useState } from "react";
function SearchBar() {
  const [busca, setBusca] = useState("");
  return (
    <div className="search-bar">
      <input
        value={busca}
        onChange={(e) => setBusca(e.target.value)}
        type="text"
        placeholder="Buscar filmes..."
      />
      <button>Buscar</button>
    </div>
  );
}

export default SearchBar;
