import Card from "./Card";
import type { Suit } from "./Card";

class CardDeck {
  public cardDeck: Card[] =[]
  private suits: Suit[] = ["diams", "hearts", "clubs", "spades"];
  private  ranks = ["2","3","4","5","6","7","8","9","10","J","Q","K","A"];

  constructor() {
    this.suits.forEach(suite => {
      this.ranks.forEach(rank => {
        const card = new Card(rank, suite);
        this.cardDeck.push(card)
      })
    })
  };

  getCard(): Card {
  const randomNumber = Math.floor(Math.random() * this.cardDeck.length );
  const [card] = this.cardDeck.splice(randomNumber, 1);
  return card;
  }

  getCards(HowMeny: number): Card[] {
    const result: Card[] = [];

    for (let i = 0; i < HowMeny; i++) {
      result.push(this.getCard());
    }

    return result;
  }
}

export default CardDeck;