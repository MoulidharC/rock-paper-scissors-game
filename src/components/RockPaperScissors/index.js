import {useState} from 'react'
import Popup from 'reactjs-popup'
import {RiCloseLine} from 'react-icons/ri'
import NavHeader from '../NavHeader'
import {
  UnorderdList,
  ListItem,
  Image,
  GameBg,
  GameBody,
  RulesPopup,
  TriggerBtn,
  PopupBody,
  TriggerBtnCon,
  ChoiceConatiner,
  Container,
  HeadEl,
  PlayAgainBtn,
  Button,
  GameResult,
} from './styledComponents'

const RockPaperScissors = props => {
  const {choicesList} = props
  const [score, setScore] = useState(0)
  const [isGameRunning, setGameRunning] = useState(true)
  const [gameStatus, setGameStatus] = useState('')
  const [userChoice, setUserChoice] = useState(null)
  const [opponentChoice, setOpponentChoice] = useState(null)

  const onClickImage = imageObj => {
    const randomNum = Math.floor(Math.random() * 3)
    const randomChoice = choicesList[randomNum]

    const myChoiceId = imageObj.id
    const randomImgId = randomChoice.id

    setUserChoice(imageObj)
    setOpponentChoice(randomChoice)

    if (myChoiceId === randomImgId) {
      setGameStatus('IT IS DRAW')
      setGameRunning(false)
      return
    }

    if (
      (myChoiceId === 'PAPER' && randomImgId === 'ROCK') ||
      (myChoiceId === 'SCISSORS' && randomImgId === 'PAPER') ||
      (myChoiceId === 'ROCK' && randomImgId === 'SCISSORS')
    ) {
      setScore(prevScore => prevScore + 1)
      setGameStatus('YOU WON')
    } else {
      setScore(prevScore => prevScore - 1)
      setGameStatus('YOU LOSE')
    }

    setGameRunning(false)
  }

  const renderRulesPopup = () => (
    <RulesPopup>
      <Popup modal trigger={<TriggerBtn type="button">Rules</TriggerBtn>}>
        {close => (
          <PopupBody>
            <TriggerBtnCon>
              <TriggerBtn type="button" onClick={() => close()}>
                <RiCloseLine />
              </TriggerBtn>
            </TriggerBtnCon>
            <Image
              rules
              src="https://assets.ccbp.in/frontend/react-js/rock-paper-scissor/rules-image.png"
              alt="rules"
            />
          </PopupBody>
        )}
      </Popup>
    </RulesPopup>
  )

  const onClickPlayAgain = () => {
    setGameRunning(true)
    setUserChoice(null)
    setOpponentChoice(null)
    setGameStatus('')
  }

  const renderPlayingView = () => (
    <>
      <UnorderdList>
        {choicesList.map(eachChoice => {
          let testId = ''
          if (eachChoice.id === 'ROCK') {
            testId = 'rockButton'
          } else if (eachChoice.id === 'PAPER') {
            testId = 'paperButton'
          } else if (eachChoice.id === 'SCISSORS') {
            testId = 'scissorsButton'
          }

          return (
            <ListItem key={eachChoice.id}>
              <Button
                type="button"
                data-testid={testId}
                onClick={() => onClickImage(eachChoice)}
              >
                <Image src={eachChoice.imageUrl} alt={eachChoice.id} />
              </Button>
            </ListItem>
          )
        })}
      </UnorderdList>
      {renderRulesPopup()}
    </>
  )

  const renderGameResultView = () => (
    <>
      <Container>
        <ChoiceConatiner>
          <HeadEl>You</HeadEl>
          <Image src={userChoice.imageUrl} alt="your choice" />
        </ChoiceConatiner>
        <ChoiceConatiner>
          <HeadEl>OPPONENT</HeadEl>
          <Image src={opponentChoice.imageUrl} alt="opponent choice" />
        </ChoiceConatiner>
      </Container>
      <GameResult>{gameStatus}</GameResult>
      <PlayAgainBtn type="button" onClick={onClickPlayAgain}>
        PLAY AGAIN
      </PlayAgainBtn>
    </>
  )

  return (
    <GameBg>
      <NavHeader score={score} />
      <GameBody>
        {isGameRunning ? renderPlayingView() : renderGameResultView()}
      </GameBody>
    </GameBg>
  )
}

export default RockPaperScissors
