function Pagination({
  totalPlayers,
  playersPerPage,
  currentPage,
  setCurrentPage,
}) {
  const totalPages = Math.ceil(totalPlayers / playersPerPage);

  const pageNumbers = [];

  for (let i = 1; i <= totalPages; i++) {
    pageNumbers.push(i);
  }

  return (
    <div className="d-flex justify-content-center align-items-center flex-wrap mt-4">

      {/* Previous */}
      <button
        className="btn btn-outline-primary me-2 mb-2"
        disabled={currentPage === 1}
        onClick={() => setCurrentPage(currentPage - 1)}
      >
        Previous
      </button>

      {/* Page Numbers */}
      {pageNumbers.map((number) => (
        <button
          key={number}
          className={`btn me-2 mb-2 ${
            currentPage === number
              ? "btn-primary"
              : "btn-outline-primary"
          }`}
          onClick={() => setCurrentPage(number)}
        >
          {number}
        </button>
      ))}

      {/* Next */}
      <button
        className="btn btn-outline-primary mb-2"
        disabled={currentPage === totalPages}
        onClick={() => setCurrentPage(currentPage + 1)}
      >
        Next
      </button>

    </div>
  );
}

export default Pagination;