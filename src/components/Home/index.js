import {Component} from 'react'

import Loader from 'react-loader-spinner'

import 'react-loader-spinner/dist/loader/css/react-spinner-loader.css'

import TeamCard from '../TeamCard'

import './index.css'

const API_URL = 'https://apis.ccbp.in/ipl'

class Home extends Component {
  constructor(props) {
    super(props)
    this.state = {teamCard: [], isLoader: true}
  }

  componentDidMount() {
    this.getTeamCard()
  }

  getTeamCard = async () => {
    const response = await fetch(API_URL)
    const data = await response.json()
    const updateData = data.teams.map(eachItem => ({
      id: eachItem.id,
      name: eachItem.name,
      teamImageUrl: eachItem.team_image_url,
    }))
    this.setState({teamCard: updateData, isLoader: false})
  }

  render() {
    const {teamCard, isLoader} = this.state

    return (
      <div className="home-container">
        {isLoader ? (
          <div data-testid="loader">
            <Loader type="TailSpin" color="#ffffff" height={50} width={50} />
          </div>
        ) : (
          <>
            <div className="logo-container">
              <img
                src="https://assets.ccbp.in/frontend/react-js/ipl-logo-img.png"
                alt="ipl logo"
                className="ipl-logo"
              />
              <h1 className="ipl-heading">IPL Dashboard</h1>
            </div>
            <ul className="teams-card-container">
              {teamCard.map(eachItem => (
                <TeamCard teamCard={eachItem} key={eachItem.id} />
              ))}
            </ul>
          </>
        )}
      </div>
    )
  }
}

export default Home
