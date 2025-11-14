import styled from 'styled-components'

export const GameBg = styled.div`
  background-color: #223a5f;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: 40px;
`
export const GameBody = styled.div`
  width: 80%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  margin-top: 50px;

  @media (max-width: 768px) {
    width: 95%;
  }
`

export const UnorderdList = styled.ul`
  list-style-type: none;
  padding: 0px;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;
`

export const ListItem = styled.li`
  @media (max-width: 768px) {
    width: 30%;
  }
  min-width: 40%;
  display: flex;
  flex-direction: column;
  align-items: center;
`

export const Image = styled.img`
  width: ${props => (props.rules ? '50%' : '250px')};
  @media (max-width: 768px) {
    width: 150px;
  }
`

export const Container = styled.div`
  display: flex;
  justify-content: space-between;
  width: 100%;
`
export const ChoiceConatiner = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
`
export const HeadEl = styled.h1`
  color: #ffffff;
  font-family: 'Roboto';
  margin: 0px;
`
export const PlayAgainBtn = styled.button`
  margin-top: 30px;
  width: 150px;
  height: 50px;
  border: none;
  outline: none;
  border-radius: 6px;
  font-size: 16px;
  font-family: 'Bree serif';
`

export const RulesPopup = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  align-self: flex-end;
`

export const TriggerBtn = styled.button`
  padding-top: 10px;
  padding-bottom: 10px;
  padding-left: 20px;
  padding-right: 20px;
  border-radius: 8px;
  border: none;
  outline: none;
  font-family: 'Bree serif';
`

export const Button = styled.button`
  background-color: transparent;
  border: none;
  outline: none;
`

export const TriggerBtnCon = styled.div`
  align-self: flex-end;
`

export const PopupBody = styled.div`
  background-color: #ffffff;
  padding-bottom: 40px;
  display: flex;
  flex-direction: column;
  align-items: center;
`
export const GameResult = styled.p`
  font-size: 32px;
  font-family: 'Roboto';
  color: #ffffff;
  font-weight: 800;
`
