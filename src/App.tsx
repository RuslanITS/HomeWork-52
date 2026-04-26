import './App.css'
import './cards.css'
import Card from "./Card.tsx";

const App = () => {

  return (
    <div className='playingCards'>
      <Card rank={'k'} suit={'diams'}></Card>
      <Card rank={'q'} suit={'hearts'}></Card>
      <Card rank={'10'} suit={'clubs'}></Card>
      <Card rank={'a'} suit={'spades'}></Card>
    </div>

  )
};

export default App
