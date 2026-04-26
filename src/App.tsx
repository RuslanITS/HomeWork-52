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
    if (deck.cardDeck.length === 0) return;

    const newCard = deck.getCard();
    setCards(prev => [...prev, newCard]);
  };

  return (
    <div className="playingCards">
      <button onClick={drawCard}>
        Взять карту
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
