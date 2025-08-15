// card.js
export default class Card {
  rank: any
  suit: any

  constructor(rank: any, suit: any) {
    this.rank = rank
    this.suit = suit
  }

  compareTo(other: Card) {
    return (
      this.rankOrder(this.rank) - this.rankOrder(other.rank) || this.suitOrder(this.suit) - this.suitOrder(other.suit)
    )
  }

  rankOrder(rank: any) {
    const arr = ['3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A', '2']
    return arr.indexOf(rank)
  }
  suitOrder(rank: any) {
    const arr = ['3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A', '2']
    return arr.indexOf(rank)
  }
}
