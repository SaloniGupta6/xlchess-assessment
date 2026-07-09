const stats = [
    { value: "10K+", label: "Players" },
    { value: "500K+", label: "Games Played" },
    { value: "4.9★", label: "Rating" },
  ];
  
  export default function HeroStats() {
    return (
      <div className="mt-12 grid grid-cols-3 gap-6 max-w-lg">
        {stats.map((stat) => (
          <div key={stat.label}>
            <h2 className="text-3xl font-bold text-white">
              {stat.value}
            </h2>
  
            <p className="mt-2 text-gray-400">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    );
  }