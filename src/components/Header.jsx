function Header() {

  const downloadJson = () => {
    window.open("/data/players.json", "_blank");
  };

  return (
    <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap">

      <div>
        <h2 className="fw-bold text-primary">
          🏀 NBA Player Directory
        </h2>

        <p className="text-muted">
          Search, Filter and Browse NBA Players
        </p>
      </div>

      <button
        className="btn btn-success"
        onClick={downloadJson}
      >
        Download JSON
      </button>

    </div>
  );
}

export default Header;