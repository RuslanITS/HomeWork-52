type Props = {
  rank: string;
  suit: "diams" | "hearts" | "clubs" | "spades";
}

const suitCard = {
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