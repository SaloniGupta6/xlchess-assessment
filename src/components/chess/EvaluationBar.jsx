export default function EvaluationBar() {
    return (
      <div className="w-6 h-[560px] rounded-full overflow-hidden border border-white/10 bg-[#20284A]">
  
        <div
          className="bg-white transition-all duration-500"
          style={{
            height: "52%",
          }}
        />
  
        <div
          className="bg-black"
          style={{
            height: "48%",
          }}
        />
  
      </div>
    );
  }