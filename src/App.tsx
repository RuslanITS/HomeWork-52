import './App.css'
import './cards.css'
import Card from "./Card.tsx";
import CardModel from './lib/Card.ts'
import CardDeck from "./lib/CardDeck.ts";
import {useState} from "react";

const App = () => {
  const [deck] = useState(new CardDeck());
  const [cards, setCards] = useState<CardModel[]>([]);

  const drawCard = () => {
    if (cards.length > 0) return;

    const newCards = deck.getCards(5);
    setCards(newCards);
  };

  return (
    <div className="playingCards">
      <button onClick={drawCard}>
        Раздать 5 карт
      </button>

      <div>
        {cards.map((card, index) => (
          <Card key={index} rank={card.rank} suit={card.suit} />
        ))}
      </div>
    </div>
  )
};

export default App
