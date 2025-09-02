function Header({ setMovies, setQuery }) {
  const handleReset = () => {
    setMovies([]);
    setQuery("");
  };

  return (
    <nav className="navbar navbar-light bg-dark justify-content-center text-white">
        <header className="mt-2">
            <h1 onClick={handleReset} style={{ cursor: "pointer" }}>
                Steven's Movie Database
            </h1>
        </header>
    </nav>
  );
}

export default Header;