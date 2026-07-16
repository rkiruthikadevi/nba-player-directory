import { useEffect, useState } from "react";
import Header from "../components/Header";
import SearchBar from "../components/searchBar";
import PlayerTable from "../components/PlayerTable";
import Pagination from "../components/Pagination";

function Home() {
  const [players, setPlayers] = useState([]);
  const [search, setSearch] = useState("");
  const [letter, setLetter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  const playersPerPage = 20;

  useEffect(() => {
  fetch("/data/players.json")
    .then((res) => res.json())
    .then((data) => {
      setPlayers(data);
    })
    .catch((err) => console.error(err));
}, []);

  const filteredPlayers = players.filter((player) => {
    const searchMatch = player.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const letterMatch =
      letter === "All" ||
      player.name.toUpperCase().startsWith(letter.toUpperCase());

    return searchMatch && letterMatch;
  });

  const lastIndex = currentPage * playersPerPage;
  const firstIndex = lastIndex - playersPerPage;
  const currentPlayers = filteredPlayers.slice(firstIndex, lastIndex);

  return (
    <div className="container-fluid p-4 bg-light min-vh-100">
      <Header />
      <p>Total Players: {players.length}</p>
<p>Filtered Players: {filteredPlayers.length}</p>


      <SearchBar
        search={search}
        setSearch={setSearch}
        letter={letter}
        setLetter={setLetter}
        setCurrentPage={setCurrentPage}
      />

      <PlayerTable players={currentPlayers} />

      <Pagination
        totalPlayers={filteredPlayers.length}
        playersPerPage={playersPerPage}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />
    </div>
  );
}

export default Home;