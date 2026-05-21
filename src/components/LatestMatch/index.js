import './index.css'

const LatestMatch = props => {
  const {latestMatch} = props
  const {
    competingTeam,
    competingTeamLogo,
    date,
    venue,
    result,
    umpires,
    manOfTheMatch,
    firstInnings,
    secondInnings,
    // eslint-disable-next-line
    matchStatus,
  } = latestMatch

  return (
    <ul className="latest-match-container">
      <li className="details-card">
        <p className="team-name">{competingTeam}</p>
        <p>{date}</p>
        <p>{venue}</p>
        <p>{result}</p>
      </li>
      <li>
        <img
          src={competingTeamLogo}
          alt={`latest match ${competingTeam}`}
          className="latest-match-image"
        />
      </li>
      <li className="team-played-container">
        <h1>First Innings</h1>
        <p>{firstInnings}</p>
        <h1>Second Innings</h1>
        <p>{secondInnings}</p>
        <h1>Man Of The Match</h1>
        <p>{manOfTheMatch}</p>
        <h1>Umpires</h1>
        <p>{umpires}</p>
      </li>
    </ul>
  )
}

export default LatestMatch
