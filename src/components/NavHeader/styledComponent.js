import styled from 'styled-components'

export const NavBg = styled.nav`
  display: flex;
  justify-content: space-between;
  width: 80%;
  border: 2px solid #ffffff;
  border-radius: 8px;
  padding: 16px;
  @media (max-width: 768px) {
    width: 95%;
  }
`

export const NavHead = styled.h1`
  color: #ffffff;
  font-family: 'Bree serif';
  margin: 0px;
`
export const ScoreHead = styled.p`
  color: #223a5f;
  font-family: ${props => (props.score ? 'Roboto' : 'Bree serif')};
  font-size: 24px;
  margin: 0px;
  margin-top: ${props => (props.score ? '15px' : '')};
`

export const NavContainer = styled.div`
  background-color: transparent;
  width: 120px;
`
export const NavScoreContainer = styled(NavContainer)`
  background-color: #ffffff;
  display: flex;
  flex-direction: column;
  align-items: center;
  border-radius: 6px;
  padding: 20px;
`
