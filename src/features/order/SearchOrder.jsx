import { useState } from "react";
import { useNavigate } from "react-router-dom";

function SearchOrder() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    if (!query) return;
    navigate(`/order/${query}`);
    setQuery("");
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Search order #"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="focus:ring-opacity-50 placheholder:text-stone-400 w-28 rounded-full bg-yellow-100 px-4 py-2 text-sm transition-all duration-300 sm:focus:w-72 focus:outline-none focus:ring-yellow-500 sm:w-64"
      />
    </form>
  );
}

export default SearchOrder;
