export type Suit = "diams" | "hearts" | "clubs" | "spades";

class Card {
  public rank: string;
  public suit: Suit;

  constructor(rank: string, suit: Suit) {
    this.rank = rank;
    this.suit = suit;
  }
}

export default Card

