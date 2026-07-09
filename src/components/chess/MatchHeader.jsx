import ChessClock from "./PlayerClock";

export default function MatchHeader() {
  return (
    <div className="space-y-5">

      <div className="flex justify-between items-center">

        <div>
          <p className="text-sm text-gray-400">
            White
          </p>

          <h3 className="text-xl font-bold">
            Magnus Carlsen
          </h3>
        </div>

        <ChessClock start={600} />
      </div>

      <div className="flex justify-between items-center">

        <div>
          <p className="text-sm text-gray-400">
            Black
          </p>

          <h3 className="text-xl font-bold">
            Hikaru Nakamura
          </h3>
        </div>

        <ChessClock start={600} />
      </div>

    </div>
  );
}