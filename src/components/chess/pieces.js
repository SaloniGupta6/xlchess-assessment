import bB from "../../assets/pieces/bB.svg";
import bK from "../../assets/pieces/bK.svg";
import bN from "../../assets/pieces/bN.svg";
import bP from "../../assets/pieces/bP.svg";
import bQ from "../../assets/pieces/bQ.svg";
import bR from "../../assets/pieces/bR.svg";

import wB from "../../assets/pieces/wB.svg";
import wK from "../../assets/pieces/wK.svg";
import wN from "../../assets/pieces/wN.svg";
import wP from "../../assets/pieces/wP.svg";
import wQ from "../../assets/pieces/wQ.svg";
import wR from "../../assets/pieces/wR.svg";

const customPieces = {
  wP: () => <img src={wP} alt="" draggable={false} />,
  wR: () => <img src={wR} alt="" draggable={false} />,
  wN: () => <img src={wN} alt="" draggable={false} />,
  wB: () => <img src={wB} alt="" draggable={false} />,
  wQ: () => <img src={wQ} alt="" draggable={false} />,
  wK: () => <img src={wK} alt="" draggable={false} />,

  bP: () => <img src={bP} alt="" draggable={false} />,
  bR: () => <img src={bR} alt="" draggable={false} />,
  bN: () => <img src={bN} alt="" draggable={false} />,
  bB: () => <img src={bB} alt="" draggable={false} />,
  bQ: () => <img src={bQ} alt="" draggable={false} />,
  bK: () => <img src={bK} alt="" draggable={false} />,
};

export default customPieces;