import { useState } from 'react'


const Statistic = (props) => {
  return (
    <tr>
      <td>{props.text}</td>
      <td>{props.value}</td>
    </tr>
  )
}

const Statistics = (props) => {

  const all = props.good + props.neutral + props.bad
  const average = (props.good - props.bad) / all
  const positive = (props.good / all) * 100 + " %"

  return (
    
      <table>
        <tbody>
          <Statistic text="good" value={props.good} />
          <Statistic text="neutral" value={props.neutral} />
          <Statistic text="bad" value={props.bad} />
          <Statistic text="all" value={all} />
          <Statistic text="average" value={average} />
          <Statistic text="positive" value={positive} /> 
        </tbody>
      </table>
  
  )
}

const Button = (props) => {
  return (
    <button onClick={props.handleClick}>
      {props.text}
    </button>
  )
}

const ButtonPanel = (props) => {
  return (
    <div>
      <Button text="good" handleClick={props.good} />
      <Button text="neutral" handleClick={props.neutral} />
      <Button text="bad" handleClick={props.bad } />
    </div>
  )
}

const App = () => {
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)

 
  return (
    <div>
      <h1>Unicafe</h1>

      <ButtonPanel
        good={() => setGood(good + 1)}
        neutral={() => setNeutral(neutral + 1)}
        bad={() => setBad(bad + 1)}
      />
      
      <p>good {good}</p>
      <p>neutral {neutral}</p>
      <p>bad {bad}</p>
      <h2>Statistics</h2>
      {good + neutral + bad === 0 ? (
        <p>No feedback given</p>
      ) : (
        <Statistics good={good} neutral={neutral} bad={bad} />
      )}

    </div>
  )
}

export default App