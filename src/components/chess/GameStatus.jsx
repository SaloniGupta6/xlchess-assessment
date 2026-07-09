export default function GameStatus({ game }) {

    return (
  
      <div className="rounded-2xl bg-white/5 border border-white/10 p-5">
  
        <h3 className="font-bold text-xl">
          Game Status
        </h3>
  
        <div className="mt-6 space-y-4">
  
          <div className="flex justify-between">
            <span className="text-gray-400">
              Turn
            </span>
  
            <span className="font-semibold text-indigo-400">
              {game.turn() === "w"
                ? "White"
                : "Black"}
            </span>
          </div>
  
          <div className="flex justify-between">
  
            <span className="text-gray-400">
              Opening
            </span>
  
            <span>
              Ruy Lopez
            </span>
  
          </div>
  
          <div className="flex justify-between">
  
            <span className="text-gray-400">
              Check
            </span>
  
            <span>
  
              {game.inCheck()
                ? "Yes"
                : "No"}
  
            </span>
  
          </div>
  
        </div>
  
      </div>
  
    );
  
  }