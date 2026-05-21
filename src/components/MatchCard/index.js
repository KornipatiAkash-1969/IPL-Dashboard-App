import './index.css'

const MatchCard = props => {
  const {matchCard} = props
  const {competingTeam, competingTeamLogo, result, matchStatus} = matchCard

  const matchResult = matchStatus === 'Won' ? 'won' : 'lost'

  return (
    <li className="match-card-container">
      <img
        src={competingTeamLogo}
        alt={`competing team ${competingTeam}`}
        className="match-card-competing-team-logo"
      />
      <p>{competingTeam}</p>
      <p>{result}</p>
      <p className={matchResult}>{matchStatus}</p>
    </li>
  )
}

export default MatchCard
