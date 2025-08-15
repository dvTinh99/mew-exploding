import Combo from './Combo'
import Deck from './Desk'
import Player from './Player'

export default class Game {
  players: Player[]
  deck: Deck
  currentCombo: Combo | null
  turnIndex: number

  constructor(playerIds: number[]) {
    this.players = playerIds.map((id) => new Player(id))
    this.deck = new Deck()
    this.currentCombo = null
    this.turnIndex = 0
  }

  start() {
    this.deck.shuffle()
    const hands = this.deck.deal(this.players.length)
    this.players.forEach((p, i) => p.receiveCards(hands[i]))
    this.currentCombo = null
  }

  playTurn(playerId: number, cardsIndices: number[]) {
    const player = this.players[this.turnIndex]
    if (player.id !== playerId) throw new Error("Not player's turn")
    const playedCards = player.playCards(cardsIndices)

    const combo = new Combo(playedCards)
    if (!combo.isValid()) throw new Error('Invalid combo')
    if (this.currentCombo && combo.compareTo(this.currentCombo) <= 0) {
      throw new Error('Combo too weak')
    }

    this.currentCombo = combo
    this.turnIndex = (this.turnIndex + 1) % this.players.length
    return combo
  }
}
