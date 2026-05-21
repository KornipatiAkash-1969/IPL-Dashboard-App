import {Component} from 'react'

import Loader from 'react-loader-spinner'

import 'react-loader-spinner/dist/loader/css/react-spinner-loader.css'

import {
  PieChart,
  Pie,
  Cell,
  Legend,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

import LatestMatch from '../LatestMatch'

import MatchCard from '../MatchCard'

import './index.css'

const URL = 'https://apis.ccbp.in/ipl/'

const COLORS = {
  Won: '#00C853',
  Lost: '#D50000',
  Draw: '#FFD600',
}

class TeamMatches extends Component {
  state = {
    latestMatchDetails: {},
    recentMatches: [],
    isLoader: true,
    teamBannerUrl: '',
  }

  componentDidMount() {
    this.getTeamMatchDetails()
  }

  onClickBackButton = () => {
    const {history} = this.props

    history.push('/')
  }

  getStatisticsData = () => {
    const {recentMatches} = this.state

    let won = 0
    let lost = 0
    let draw = 0

    recentMatches.forEach(eachMatch => {
      const status = eachMatch.matchStatus.toLowerCase()

      if (status === 'won') {
        won += 1
      } else if (status === 'lost') {
        lost += 1
      } else {
        draw += 1
      }
    })

    return [
      {
        id: 'WON',
        name: 'Won',
        value: won,
      },
      {
        id: 'LOST',
        name: 'Lost',
        value: lost,
      },
      {
        id: 'DRAW',
        name: 'Draw',
        value: draw,
      },
    ]
  }

  getTeamMatchDetails = async () => {
    const {match} = this.props
    const {params} = match
    const {id} = params

    const response = await fetch(`${URL}${id}`)

    const data = await response.json()

    const latestMatchDetails = {
      competingTeam: data.latest_match_details.competing_team,
      competingTeamLogo: data.latest_match_details.competing_team_logo,
      date: data.latest_match_details.date,
      venue: data.latest_match_details.venue,
      result: data.latest_match_details.result,
      id: data.latest_match_details.id,
      umpires: data.latest_match_details.umpires,
      manOfTheMatch: data.latest_match_details.man_of_the_match,
      firstInnings: data.latest_match_details.first_innings,
      secondInnings: data.latest_match_details.second_innings,
      matchStatus: data.latest_match_details.match_status,
    }

    const recentMatches = data.recent_matches.map(eachItem => ({
      id: eachItem.id,
      competingTeam: eachItem.competing_team,
      competingTeamLogo: eachItem.competing_team_logo,
      date: eachItem.date,
      result: eachItem.result,
      matchStatus: eachItem.match_status,
    }))

    this.setState({
      latestMatchDetails,
      recentMatches,
      teamBannerUrl: data.team_banner_url,
      isLoader: false,
    })
  }

  renderPieChart = () => {
    const statisticsData = this.getStatisticsData()

    return (
      <div className="chart-container">
        <h1 className="chart-heading">IPL Match Performance</h1>

        <ResponsiveContainer width="100%" height={350}>
          <PieChart>
            <Pie
              data={statisticsData}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={110}
              label
            >
              {statisticsData.map(eachItem => (
                <Cell key={eachItem.id} fill={COLORS[eachItem.name]} />
              ))}
            </Pie>

            <Tooltip />

            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    )
  }

  renderSuccessView = () => {
    const {teamBannerUrl, latestMatchDetails, recentMatches} = this.state

    return (
      <>
        <img
          src={teamBannerUrl}
          alt="team banner"
          className="team-banner-image"
        />

        <LatestMatch latestMatch={latestMatchDetails} />

        {this.renderPieChart()}

        <ul className="matchs-card-container">
          {recentMatches.map(eachItem => (
            <MatchCard matchCard={eachItem} key={eachItem.id} />
          ))}
        </ul>
      </>
    )
  }

  renderLoader = () => (
    <div data-testid="loader" className="loader-container">
      <Loader type="TailSpin" color="#ffffff" height={50} width={50} />
    </div>
  )

  render() {
    const {isLoader} = this.state

    return (
      <div className="team-matches-container">
        <button
          type="button"
          className="back-button"
          onClick={this.onClickBackButton}
        >
          Back
        </button>

        {isLoader ? this.renderLoader() : this.renderSuccessView()}
      </div>
    )
  }
}

export default TeamMatches
