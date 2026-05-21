import {Component} from 'react'

import Loader from 'react-loader-spinner'

import 'react-loader-spinner/dist/loader/css/react-spinner-loader.css'

import LatestMatch from '../LatestMatch'

import MatchCard from '../MatchCard'

import './index.css'

const URL = 'https://apis.ccbp.in/ipl/'

class TeamMatches extends Component {
  constructor(props) {
    super(props)
    this.state = {
      latestMatchDetails: {},
      recentMatches: [],
      isLoader: true,
      teamBannerUrl: '',
    }
  }

  componentDidMount() {
    this.getTeamMatchDetails()
  }

  getTeamMatchDetails = async () => {
    const {match} = this.props
    const {params} = match
    const {id} = params
    const API_URL = URL + id
    const response = await fetch(API_URL)
    const data = await response.json()
    const teamBannerUrl = data.team_banner_url
    const latestMatchDetails = data.latest_match_details
    const recentMatches = data.recent_matches
    const updatedLatestMatchDetails = {
      competingTeam: latestMatchDetails.competing_team,
      competingTeamLogo: latestMatchDetails.competing_team_logo,
      date: latestMatchDetails.date,
      venue: latestMatchDetails.venue,
      result: latestMatchDetails.result,
      id: latestMatchDetails.id,
      umpires: latestMatchDetails.umpires,
      manOfTheMatch: latestMatchDetails.man_of_the_match,
      firstInnings: latestMatchDetails.first_innings,
      secondInnings: latestMatchDetails.second_innings,
      matchStatus: latestMatchDetails.match_status,
    }
    const updatedRecentMatches = recentMatches.map(eachItem => ({
      id: eachItem.id,
      competingTeam: eachItem.competing_team,
      competingTeamLogo: eachItem.competing_team_logo,
      date: eachItem.date,
      result: eachItem.result,
      matchStatus: eachItem.match_status,
    }))

    this.setState({
      isLoader: false,
      teamBannerUrl,
      latestMatchDetails: updatedLatestMatchDetails,
      recentMatches: updatedRecentMatches,
    })
  }

  render() {
    const {isLoader, teamBannerUrl, latestMatchDetails, recentMatches} =
      this.state

    return (
      <div className="team-matches-container">
        {isLoader ? (
          <div testid="loader">
            <Loader type="TailSpin" color="#ffffff" height={50} width={50} />
          </div>
        ) : (
          <>
            <img
              src={teamBannerUrl}
              alt="team banner"
              className="team-banner-image"
            />
            <LatestMatch latestMatch={latestMatchDetails} />
            <ul className="matchs-card-container">
              {recentMatches.map(eachItem => (
                <MatchCard matchCard={eachItem} key={eachItem.id} />
              ))}
            </ul>
          </>
        )}
      </div>
    )
  }
}

export default TeamMatches
