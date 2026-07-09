import { motion } from "framer-motion";

export default function MoveHistory({ history }) {
  return (
    <div className="rounded-2xl bg-white/5 border border-white/10 p-6">

      <h2 className="text-2xl font-bold mb-5">
        Move History
      </h2>

      {history.length === 0 ? (
        <p className="text-gray-400">
          No moves yet.
        </p>
      ) : (

        <div className="space-y-3 max-h-[420px] overflow-y-auto">

          {Array.from({
            length: Math.ceil(history.length / 2),
          }).map((_, index) => {

            const whiteMove = history[index * 2];

            const blackMove = history[index * 2 + 1];

            return (

              <motion.div
                key={index}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                className="grid grid-cols-[45px_1fr_1fr] border-b border-white/5 pb-2"
              >

                <span className="text-gray-500">
                  {index + 1}.
                </span>

                <span className="font-semibold">
                  {whiteMove?.san ?? "-"}
                </span>

                <span className="text-gray-300">
                  {blackMove?.san ?? ""}
                </span>

              </motion.div>

            );

          })}

        </div>

      )}

    </div>
  );
}