function SearchBar({

  search,

  setSearch,

  letter,

  setLetter,

  setCurrentPage,

}) {

  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");



  return (

    <div className="d-flex justify-content-between align-items-center flex-wrap my-3">



      {/* Search Box */}

      <input

  type="text"

  className="form-control"

  placeholder="Search By Name"

  value={search}

  onChange={(e) => {

    setSearch(e.target.value);

    setCurrentPage(1);

  }}

/>



      {/* Alphabet Buttons */}

      <div className="mt-3 mt-md-0">



        <button

          className={`btn btn-sm mx-1 ${

            letter === "All"

              ? "btn-primary"

              : "btn-outline-primary"

          }`}

          onClick={() => {

            setLetter("All");

            setCurrentPage(1);

          }}

        >

          All

        </button>



        {letters.map((item) => (

          <button

            key={item}

            className={`btn btn-sm mx-1 ${

              letter === item

                ? "btn-primary"

                : "btn-outline-primary"

            }`}

            onClick={() => {

              setLetter(item);

              setCurrentPage(1);

            }}

          >

            {item}

          </button>

        ))}



      </div>

    </div>

  );

}



export default SearchBar;