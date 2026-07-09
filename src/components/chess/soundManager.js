import move from "../../assets/sounds/move.mp3";
import capture from "../../assets/sounds/capture.mp3";
import check from "../../assets/sounds/check.mp3";
import checkmate from "../../assets/sounds/checkmate.mp3";
import win from "../../assets/sounds/win.mp3";
import lose from "../../assets/sounds/lose.mp3";
import draw from "../../assets/sounds/draw.mp3";

const sounds = {
  move: new Audio(move),
  capture: new Audio(capture),
  check: new Audio(check),
  checkmate: new Audio(checkmate),
  win: new Audio(win),
  lose: new Audio(lose),
  draw: new Audio(draw),
};

Object.values(sounds).forEach((audio) => {
  audio.preload = "auto";
});

export function playSound(name) {
  const audio = sounds[name];

  if (!audio) return;

  audio.pause();
  audio.currentTime = 0;

  audio.play().catch(() => {});
}