import { motion } from 'framer-motion';
import { Network, TrendingUp } from 'lucide-react';

interface GraphPanelProps {
  hasData: boolean;
  imageUrl?: string; // ✅ NEW: backend graph image URL
}

export function GraphPanel({ hasData, imageUrl }: GraphPanelProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="relative rounded-3xl p-8 backdrop-blur-xl h-full"
      style={{
        background: 'rgba(10, 26, 63, 0.25)',
        border: '1px solid rgba(91, 46, 255, 0.25)',
        boxShadow: `
          0 8px 32px rgba(0, 0, 0, 0.4),
          0 0 40px rgba(39, 242, 211, 0.1),
          inset 0 1px 0 rgba(255, 255, 255, 0.05)
        `,
      }}
    >
      {/* Top glow effect */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-32 opacity-30 blur-3xl pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse, rgba(91, 46, 255, 0.4), transparent)',
        }}
      />

      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-lg flex items-center justify-center"
              style={{
                background: 'linear-gradient(135deg, rgba(91, 46, 255, 0.3), rgba(39, 242, 211, 0.3))',
                border: '1px solid rgba(91, 46, 255, 0.4)',
                boxShadow: '0 0 20px rgba(39, 242, 211, 0.2)',
              }}
            >
              <Network className="w-5 h-5 text-[#27F2D3]" />
            </div>
            <div>
              <h3 className="text-white">Route Optimization Graph</h3>
              <p className="text-xs text-gray-400">Multi-objective network visualization</p>
            </div>
          </div>

          {hasData && (
            <div
              className="px-3 py-1 rounded-full text-xs flex items-center gap-1"
              style={{
                background: 'rgba(39, 242, 211, 0.1)',
                border: '1px solid rgba(39, 242, 211, 0.3)',
              }}
            >
              <div className="w-1.5 h-1.5 rounded-full bg-[#27F2D3] animate-pulse" />
              <span className="text-[#27F2D3]">Live</span>
            </div>
          )}
        </div>

        {/* Graph Container */}
        <div
          className="relative rounded-2xl overflow-hidden"
          style={{
            background: 'rgba(0, 0, 0, 0.4)',
            border: '1px solid rgba(91, 46, 255, 0.2)',
            boxShadow: 'inset 0 2px 8px rgba(0, 0, 0, 0.6)',
            minHeight: '400px',
          }}
        >
          {/* Grid overlay */}
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: `
                linear-gradient(rgba(91, 46, 255, 0.5) 1px, transparent 1px),
                linear-gradient(90deg, rgba(91, 46, 255, 0.5) 1px, transparent 1px)
              `,
              backgroundSize: '40px 40px',
            }}
          />

          {hasData ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="relative z-10 p-4 flex items-center justify-center h-full"
            >
              {imageUrl ? (
                <img
                  src={imageUrl}
                  alt="Graph Visualization"
                  className="max-h-[460px] w-full object-contain rounded-xl border border-[#5B2EFF]/30"
                />
              ) : (
                <div className="text-center space-y-6">
                  <motion.div
                    animate={{ scale: [1, 1.1, 1], rotate: [0, 5, -5, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                    className="mx-auto w-32 h-32 rounded-full flex items-center justify-center"
                    style={{
                      background:
                        'radial-gradient(circle, rgba(91, 46, 255, 0.3), rgba(39, 242, 211, 0.2))',
                      border: '2px solid rgba(91, 46, 255, 0.4)',
                      boxShadow: '0 0 40px rgba(39, 242, 211, 0.3)',
                    }}
                  >
                    <TrendingUp className="w-16 h-16 text-[#27F2D3]" />
                  </motion.div>
                  <div>
                    <p className="text-gray-300 mb-2">Graph Visualization Active</p>
                    <p className="text-sm text-gray-500">Backend-generated network graph will render here</p>
                  </div>
                </div>
              )}
            </motion.div>
          ) : (
            <div className="relative z-10 p-8 flex items-center justify-center h-full min-h-[400px]">
              <div className="text-center space-y-4">
                <div
                  className="mx-auto w-24 h-24 rounded-full flex items-center justify-center"
                  style={{
                    background: 'rgba(91, 46, 255, 0.15)',
                    border: '1px solid rgba(91, 46, 255, 0.3)',
                  }}
                >
                  <Network className="w-12 h-12 text-[#5B2EFF]/50" />
                </div>
                <div>
                  <p className="text-gray-400 mb-1">Awaiting Route Generation</p>
                  <p className="text-sm text-gray-600">Configure parameters and generate to visualize</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
