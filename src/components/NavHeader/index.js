import {
  NavBg,
  NavHead,
  NavContainer,
  ScoreHead,
  NavScoreContainer,
} from './styledComponent'

const NavHeader = props => {
  const {score} = props
  return (
    <NavBg>
      <NavContainer>
        <NavHead>Rock Paper Scissors</NavHead>
      </NavContainer>
      <NavScoreContainer>
        <ScoreHead>Score</ScoreHead>
        <ScoreHead score>{score}</ScoreHead>
      </NavScoreContainer>
    </NavBg>
  )
}

export default NavHeader
