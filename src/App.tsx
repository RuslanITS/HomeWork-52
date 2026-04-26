import './App.css'
import './cards.css'
import Card from "./Card.tsx";
import CardModel from './lib/Card.ts'
import CardDeck from "./lib/CardDeck.ts";
import {useState} from "react";
import PokerHand from "./lib/PokerHand";

const App = () => {
  const [deck] = useState(new CardDeck());
  const [cards, setCards] = useState<CardModel[]>([]);

  const hand = new PokerHand(cards);
  const result = hand.getOutcome();

  const drawCard = () => {

    const newCards = deck.getCards(5);
    setCards(newCards);
  };

  const resetGame = () => {
    setCards([]);
  };

  return (
    <div className="playingCards faceImages">
      {cards.length === 0 ? (
        <button onClick={drawCard}>Раздать</button>
      ) : (
        <button onClick={resetGame}>Новая игра</button>
      )}
      <div>
        {cards.map((card, index) => (
          <Card key={index} rank={card.rank} suit={card.suit} />
        ))}
        {cards.length > 0 && <p>{result}</p>}
      </div>
    </div>
  )
};

export default App
