const pieces = {
    wp: "/src/assets/pieces/wP.svg",
    wr: "/src/assets/pieces/wR.svg",
    wn: "/src/assets/pieces/wN.svg",
    wb: "/src/assets/pieces/wB.svg",
    wq: "/src/assets/pieces/wQ.svg",
    wk: "/src/assets/pieces/wK.svg",
  
    bp: "/src/assets/pieces/bP.svg",
    br: "/src/assets/pieces/bR.svg",
    bn: "/src/assets/pieces/bN.svg",
    bb: "/src/assets/pieces/bB.svg",
    bq: "/src/assets/pieces/bQ.svg",
    bk: "/src/assets/pieces/bK.svg",
  };
  
  export default function ChessSquare({
    piece,
    dark,
    highlight,
  }) {
    return (
      <div
        className={`
          aspect-square
          flex
          items-center
          justify-center
          transition-all
          duration-500
          ${dark ? "bg-[#B58863]" : "bg-[#F0D9B5]"}
          ${highlight ? "ring-4 ring-violet-400 z-20" : ""}
        `}
      >
        {piece && (
          <img
            src={pieces[piece]}
            alt=""
            draggable={false}
            className="
              w-[82%]
              h-[82%]
              select-none
              pointer-events-none
              transition-all
              duration-500
              drop-shadow-lg
            "
          />
        )}
      </div>
    );
  }