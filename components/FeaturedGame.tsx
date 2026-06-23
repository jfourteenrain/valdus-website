export default function FeaturedGame() {
  return (
    <div className="border border-white/10 bg-black/70 p-6 backdrop-blur-sm">
      <p className="mb-4 text-xs tracking-[0.35em] text-blue-400">
        FEATURED GAME
      </p>

      <h2 className="text-3xl font-black tracking-wider">BE LOST</h2>

      <p className="mt-3 max-w-md text-sm leading-6 text-white/65">
        A third-person survival horror game where reality twists and memories
        become your worst nightmare.
      </p>

      <button className="mt-6 text-xs font-semibold tracking-[0.2em] text-blue-400">
        VIEW GAME →
      </button>
    </div>
  );
}