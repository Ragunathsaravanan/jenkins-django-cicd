export const MOVES = [
  { id: 1, name: 'Rock', image: '/resources/Rock.png' },
  { id: 2, name: 'Paper', image: '/resources/Paper.png' },
  { id: 3, name: 'Scissors', image: '/resources/Sissor.png' }
];
export function decideRound(player, computer) {
  if (player === computer) return 'tie';
  if ((player === 1 && computer === 3) || (player === 2 && computer === 1) || (player === 3 && computer === 2)) return 'win';
  return 'lose';
}
