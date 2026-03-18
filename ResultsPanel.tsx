import { motion } from "framer-motion";
import { Clock, DollarSign, Leaf, Route, TrendingDown, Award } from "lucide-react";

export interface RouteResult {
  id: number;
  routeName: string;
  distance: string;
  time: string;
  cost: string;
  carbon: string;
  score: number;
  isPareto: boolean;
  path?: string[];
}

interface ResultsPanelProps {
  hasData: boolean;
  source: string;
  destination: string;
  priority: string;
  results: RouteResult[];
}

export function ResultsPanel({ hasData, source, destination, priority, results }: ResultsPanelProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6 }}
      className="relative rounded-3xl p-8 backdrop-blur-xl h-full"
      style={{
        background: "rgba(10, 26, 63, 0.25)",
        border: "1px solid rgba(91, 46, 255, 0.25)",
      }}
    >
      <div className="relative z-10">

        {/* Journey Summary */}
        {hasData && (
          <div className="mb-6 p-4 rounded-xl bg-black/30 border border-[#5B2EFF]/30">
            <p className="text-gray-200 text-sm">
              <strong>{source}</strong> ➝ <strong>{destination}</strong>
              <div className="text-[#27F2D3] text-xs">Optimizing: {priority}</div>
            </p>
          </div>
        )}

        {/* Results */}
        <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
          {hasData ? (
            results.map((r, i) => (
              <motion.div
                key={r.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + i * 0.1 }}
                className="rounded-2xl p-5 group cursor-pointer bg-black/40 border border-[#5B2EFF]/30"
              >
                <div className="flex items-start justify-between mb-4">
                  <h4 className="text-white">{r.routeName}</h4>

                  <div
                    className="px-3 py-1 rounded-lg text-sm"
                    style={{
                      background: `linear-gradient(135deg, rgba(91,46,255,.2), rgba(39,242,211,.2))`,
                    }}
                  >
                    <span className="text-white">{r.score}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 text-gray-300 text-sm">
                  <div className="flex items-center gap-2"><Route /> {r.distance}</div>
                  <div className="flex items-center gap-2"><Clock /> {r.time}</div>
                  <div className="flex items-center gap-2"><DollarSign /> {r.cost}</div>
                  <div className="flex items-center gap-2"><Leaf /> {r.carbon}</div>
                </div>

                {r.isPareto && (
                  <div className="mt-3 text-xs text-[#27F2D3] flex items-center gap-1">
                    <Award size={12} /> Pareto Optimal
                  </div>
                )}
              </motion.div>
            ))
          ) : (
            <div className="flex justify-center items-center h-48 flex-col text-gray-500">
              <TrendingDown size={40} />
              No results yet
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
