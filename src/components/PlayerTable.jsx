function PlayerTable({ players }) {
  return (
    <div className="table-responsive mt-3">
      <table className="table table-bordered table-hover bg-white shadow-sm">

        <thead className="table-primary text-center">
          <tr>
            <th>PLAYER</th>
            <th>TEAM</th>
            <th>POSITION</th>
            <th>HEIGHT</th>
            <th>WEIGHT</th>
            <th>COUNTRY</th>
          </tr>
        </thead>

        <tbody>
          {players.length > 0 ? (
            players.map((player) => (
              <tr key={player.playerId} className="text-center">
                <td>{player.name}</td>
                <td>{player.team}</td>
                <td>{player.position}</td>
                <td>{player.height}</td>
                <td>{player.weight} lbs</td>
                <td>{player.country}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6" className="text-center text-danger">
                No Players Found
              </td>
            </tr>
          )}
        </tbody>

      </table>
    </div>
  );
}

export default PlayerTable;