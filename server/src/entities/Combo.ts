import Card from './Card'

// combo.js
export default class Combo {
  cards: Card[]
  type: string
  constructor(cards: Card[]) {
    this.cards = cards
    this.type = this.getComboType() // single, pair, triplet, sequence, double_sequence, quad, bomb_sequence
  }

  getComboType(): string {
    // ... existing logic for single, pair, triplet, sequence, double_sequence, quad

    // Phát hiện bomb: sảnh đôi (double_sequence) đủ dài 3+ cặp OR tứ quý
    if (this.isDoubleSequence() && this.cards.length >= 6) {
      return 'bomb_sequence' // bom dạng sảnh đôi
    }
    if (this.isQuad()) {
      return 'quad' // tứ quý cũng là bomb tiềm năng
    }

    return 'invalid'
  }

  isQuad() {
    return this.cards.length === 4 && this.cards.every((c) => c.rank === this.cards[0].rank)
  }

  isDoubleSequence() {
    const len = this.cards.length
    if (len < 6 || len % 2 !== 0) return false
    const ranks = this.cards.map((c) => c.rank).sort((a, b) => rankOrder(a) - rankOrder(b))
    for (let i = 0; i < len; i += 2) {
      if (ranks[i] !== ranks[i + 1]) return false
      if (i >= 2 && rankOrder(ranks[i]) - rankOrder(ranks[i - 2]) !== 1) {
        return false
      }
    }
    return true
  }

  canBeatTwo(prevCombo: Combo) {
    const prev = prevCombo
    const curr = this
    const prevIsTwo =
      (prev.type === 'single' && prev.cards[0].rank === '2') ||
      (prev.type === 'pair' && prev.cards.every((c) => c.rank === '2')) ||
      (prev.type === 'triplet' && prev.cards.every((c) => c.rank === '2'))

    if (!prevIsTwo) return false

    const prevCount = prev.cards.length
    if (this.isQuad()) {
      return true
    }
    if (this.type === 'bomb_sequence') {
      const pairs = this.cards.length / 2
      return (prevCount === 1 && pairs >= 3) || (prevCount === 2 && pairs >= 4) || (prevCount === 3 && pairs >= 5)
    }

    return false
  }

  isValid() {
    return this.type !== 'invalid'
  }

  compareTo(other: Combo) {
    if (this.type === 'bomb_sequence' && other.type === 'bomb_sequence') {
      // so sánh theo high card trong các cặp cuối
    }
    if (this.isQuad() && other.isQuad()) {
      // so sánh theo rank tứ quý
    }
    if (this.type === other.type) {
      // so sánh như trước: dựa trên lá lớn nhất
    }
    // bomb chặt 2: tự xử lý riêng
    return -1
  }
}

function rankOrder(rank: string) {
  const arr = ['3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A', '2']
  return arr.indexOf(rank)
}
