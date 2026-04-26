import Card from "./Card.ts";

class CardDeck {
  public cardDeck: Card[] =[]
  private  suits = ["diams", "hearts", "clubs", "spades"];
  private  ranks = ["2","3","4","5","6","7","8","9","10","J","Q","K","A"];

  constructor() {
    this.suits.forEach(suite => {
      this.ranks.forEach(rank => {
        const card = new Card(rank, suite);
        this.cardDeck.push(card)
      })
    })
  }
}

export default CardDeck;