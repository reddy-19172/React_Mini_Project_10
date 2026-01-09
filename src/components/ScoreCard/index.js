import './index.css'

const ScoreCard = props => {
  const {score, onPlayAgain} = props

  return (
    <div className="score-card-bg">
      <div className="score-card-container">
        <div className="stars-container">
          <img
            src="https://assets.ccbp.in/frontend/react-js/match-game-trophy.png"
            alt="trophy"
            className="trophy-img"
          />
        </div>

        <p className="your-score-text">YOUR SCORE</p>
        <p className="score-value">{score}</p>

        <button type="button" className="play-again-btn" onClick={onPlayAgain}>
          <img
            src="https://assets.ccbp.in/frontend/react-js/match-game-play-again-img.png"
            alt="reset"
            className="reset-img"
          />
          PLAY AGAIN
        </button>
      </div>
    </div>
  )
}

export default ScoreCard
