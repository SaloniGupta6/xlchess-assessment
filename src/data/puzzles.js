export const puzzles = [
    {
      id: 1,
  
      title: "Mate in 2",
  
      difficulty: "Easy",
  
      rating: 850,
  
      time: "1 min",
  
      fen: "6k1/5ppp/8/8/8/8/5PPP/6K1 w - - 0 1",
  
      description: "White to move and deliver checkmate in two moves.",
  
      solution: [
        "g2g3",
        "g7g6",
        "g3g4",
      ],
    },
  
    {
      id: 2,
  
      title: "Fork Tactics",
  
      difficulty: "Medium",
  
      rating: 1450,
  
      time: "3 mins",
  
      fen: "r1bqkbnr/pppp1ppp/2n5/4p3/3P4/5N2/PPP2PPP/RNBQKB1R w KQkq - 2 4",
  
      description: "Find the tactical knight fork.",
  
      solution: [
        "d4d5",
      ],
    },
  
    {
      id: 3,
  
      title: "Brilliant Sacrifice",
  
      difficulty: "Hard",
  
      rating: 2100,
  
      time: "5 mins",
  
      fen: "r3k2r/pppq1ppp/2n1bn2/3pp3/3PP3/2PB1N2/PP3PPP/RNBQ1RK1 w kq - 0 8",
  
      description: "Find the strongest attacking sacrifice.",
  
      solution: [
        "d4e5",
      ],
    },
  ];