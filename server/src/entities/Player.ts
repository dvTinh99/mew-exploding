import Card from './Card'

export default class Player {
  id: number
  hand: Card[]
  constructor(id: number) {
    this.id = id
    this.hand = []
  }

  receiveCards(cards: Card[]) {
    this.hand.push(...cards)
  }

  playCards(cardIndices: number[]) {
    // Cầm các lá từ hand theo index
    const played = cardIndices.map((i) => this.hand[i])
    // Xóa khỏi hand
    this.hand = this.hand.filter((_, i) => !cardIndices.includes(i))
    return played
  }
}
