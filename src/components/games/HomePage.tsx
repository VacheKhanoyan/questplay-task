import GameGridWrapper from './GameGrid/GameGridWrapper';

export default function Page() {
  return (
    <main className="p-6">
      <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Casino Lobby</h1>
      <GameGridWrapper />
    </main>
  );
}