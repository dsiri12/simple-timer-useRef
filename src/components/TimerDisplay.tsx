type Props = {
  time: number
}

const TimerDisplay = ({time}: Props) => {
  return (  <h2 className="text-4xl font-semibold mt-4">⌛Timer: {time}</h2> );
}
 
export default TimerDisplay;