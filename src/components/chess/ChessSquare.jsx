import wp from "../../assets/pieces/wP.svg";
import wr from "../../assets/pieces/wR.svg";
import wn from "../../assets/pieces/wN.svg";
import wb from "../../assets/pieces/wB.svg";
import wq from "../../assets/pieces/wQ.svg";
import wk from "../../assets/pieces/wK.svg";

import bp from "../../assets/pieces/bP.svg";
import br from "../../assets/pieces/bR.svg";
import bn from "../../assets/pieces/bN.svg";
import bb from "../../assets/pieces/bB.svg";
import bq from "../../assets/pieces/bQ.svg";
import bk from "../../assets/pieces/bK.svg";

const pieces = {
  wp,
  wr,
  wn,
  wb,
  wq,
  wk,
  bp,
  br,
  bn,
  bb,
  bq,
  bk,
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
          className="w-[82%] h-[82%] pointer-events-none select-none"
        />
      )}
    </div>
  );
}