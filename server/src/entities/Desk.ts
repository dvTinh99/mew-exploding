import Card from './Card'

export default class Deck {
  cards: Card[]

  constructor() {
    this.cards = []
    const ranks = ['3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A', '2']
    const suits = ['♠', '♣', '♦', '♥']
    for (const r of ranks)
      for (const s of suits) {
        this.cards.push(new Card(r, s))
      }
  }

  shuffle() {
    // xáo bài Fisher–Yates
    for (let i = this.cards.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[this.cards[i], this.cards[j]] = [this.cards[j], this.cards[i]]
    }
  }

  deal(numPlayers: number) {
    const hands = Array.from({ length: numPlayers }, (): Card[] => [])
    this.cards.forEach((card: Card, i) => {
      hands[i % numPlayers].push(card)
    })
    return hands
  }
}
