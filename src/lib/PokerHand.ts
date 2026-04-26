import Card from "./Card";

class PokerHand {
  private cards: Card[];

  constructor(cards: Card[]) {
    this.cards = cards;
  }

  private getRankCounts() {
    const counts: Record<string, number> = {};

    this.cards.forEach(card => {
      counts[card.rank] = (counts[card.rank] || 0) + 1;
    });

    return counts;
  }

  private isFlush(): boolean {
    if (this.cards.length === 0) return false;

    const firstSuit = this.cards[0].suit;
    return this.cards.every(card => card.suit === firstSuit);
  }

  getOutcome(): string {
    if (this.cards.length === 0) return "";

    const counts = Object.values(this.getRankCounts());

    if (counts.includes(4)) return "Каре";

    if (counts.includes(3) && counts.includes(2)) return "Фулл-хаус";

    if (this.isFlush()) return "Флеш";

    if (counts.includes(3)) return "Тройка";

    const pairs = counts.filter(c => c === 2).length;

    if (pairs === 2) return "Две пары";
    if (pairs === 1) return "Одна пара";

    return "Старшая карта";
  }
}

export default PokerHand;