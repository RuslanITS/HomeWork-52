import type { Suit } from "./lib/Card";

type Props = {
  rank: string;
  suit: Suit;
};

const suitCard: Record<Suit, string>  = {
  diams: "♦",
  hearts: "♥",
  clubs: "♣",
  spades: "♠"
}

const Card = ({rank, suit}: Props) => {
  return(
    <span className={`card rank-${rank.toLowerCase()} ${suit}`}>
    <span className="rank">{rank.toUpperCase()}</span>
    <span className="suit">{suitCard[suit]}</span>
</span>
  )
}

export default Card