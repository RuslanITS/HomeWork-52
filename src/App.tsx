import './App.css'
import './cards.css'
import Card from "./Card";
import CardModel from './lib/Card'
import CardDeck from "./lib/CardDeck";
import { useState } from "react";
import PokerHand from "./lib/PokerHand";

const App = () => {
  const [deck] = useState(new CardDeck());
  const [cards, setCards] = useState<CardModel[]>([]);
  const [selected, setSelected] = useState<number[]>([]);

  const hand = new PokerHand(cards);
  const result = hand.getOutcome();

  const drawCard = () => {
    const newCards = deck.getCards(5);
    setCards(newCards);
  };

  const resetGame = () => {
    setCards([]);
    setSelected([]);
  };

  const toggleSelect = (index: number) => {
    if (selected.includes(index)) {
      setSelected(selected.filter(i => i !== index));
    } else {
      setSelected([...selected, index]);
    }
  };

  const replaceCards = () => {
    const newCards = [...cards];

    selected.forEach(index => {
      if (deck.cardDeck.length > 0) {
        newCards[index] = deck.getCard();
      }
    });

    setCards(newCards);
    setSelected([]);
  };

  return (
    <div className="playingCards faceImages">

      {cards.length === 0 ? (
        <button onClick={drawCard}>Раздать 5 карт</button>
      ) : (
        <button onClick={resetGame}>Новая игра</button>
      )}

      {selected.length > 0 && (
        <button onClick={replaceCards}>
          Заменить
        </button>
      )}

      <div>
        {cards.map((card, index) => (
          <div
            key={index}
            onClick={() => toggleSelect(index)}
            className={`card-wrapper ${selected.includes(index) ? "selected" : ""}`}
          >
            <Card rank={card.rank} suit={card.suit} />
          </div>
        ))}
      </div>

      {cards.length > 0 && <p>{result}</p>}
    </div>
  );
};

export default App;