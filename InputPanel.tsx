import { useState } from 'react';
import { motion } from 'framer-motion';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { MapPin, Navigation, Target } from 'lucide-react';

interface InputPanelProps {
  onGenerateRoute: (source: string, destination: string, priority: string) => void;
}

export function InputPanel({ onGenerateRoute }: InputPanelProps) {
  const [source, setSource] = useState('');
  const [destination, setDestination] = useState('');
  const [priority, setPriority] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = () => {
    if (source && destination && priority) {
      setIsGenerating(true);
      setTimeout(() => {
        onGenerateRoute(source, destination, priority);
        setIsGenerating(false);
      }, 1500);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="h-full flex items-center justify-center p-8"
    >
      <div className="w-full max-w-md">
        <motion.div
          className="relative rounded-3xl p-8 backdrop-blur-xl"
          style={{
            background: 'rgba(10, 26, 63, 0.3)',
            border: '1px solid rgba(91, 46, 255, 0.3)',
            boxShadow: `
              0 8px 32px rgba(0, 0, 0, 0.4),
              0 0 40px rgba(91, 46, 255, 0.15),
              inset 0 1px 0 rgba(255, 255, 255, 0.1)
            `,
          }}
        >
          {/* Glow effect overlay */}
          <div
            className="absolute inset-0 rounded-3xl opacity-50 blur-xl pointer-events-none"
            style={{
              background: 'radial-gradient(circle at 50% 0%, rgba(91, 46, 255, 0.2), transparent 70%)',
            }}
          />

          <div className="relative z-10 space-y-7">
            {/* Title */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-center mb-8"
            >
              <h2 className="text-white mb-2" style={{ textShadow: '0 0 20px rgba(39, 242, 211, 0.5)' }}>
                Route Configuration
              </h2>
              <p className="text-sm text-gray-400">Define your journey parameters</p>
            </motion.div>

            {/* Source Input */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="space-y-2"
            >
              <label className="flex items-center gap-2 text-sm text-gray-300 ml-1">
                <MapPin className="w-4 h-4 text-[#27F2D3]" />
                Source Location
              </label>
              <div className="relative group">
                <Input
                  value={source}
                  onChange={(e) => setSource(e.target.value)}
                  placeholder="Enter starting point..."
                  className="h-12 rounded-xl border-2 border-[#5B2EFF]/30 bg-black/40 backdrop-blur-md text-white placeholder:text-gray-500 transition-all duration-300 focus:border-[#27F2D3] focus:shadow-[0_0_20px_rgba(39,242,211,0.3)]"
                  style={{
                    boxShadow: 'inset 0 2px 8px rgba(0, 0, 0, 0.5)',
                  }}
                />
              </div>
            </motion.div>

            {/* Destination Input */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="space-y-2"
            >
              <label className="flex items-center gap-2 text-sm text-gray-300 ml-1">
                <Navigation className="w-4 h-4 text-[#27F2D3]" />
                Destination
              </label>
              <div className="relative group">
                <Input
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  placeholder="Enter destination..."
                  className="h-12 rounded-xl border-2 border-[#5B2EFF]/30 bg-black/40 backdrop-blur-md text-white placeholder:text-gray-500 transition-all duration-300 focus:border-[#27F2D3] focus:shadow-[0_0_20px_rgba(39,242,211,0.3)]"
                  style={{
                    boxShadow: 'inset 0 2px 8px rgba(0, 0, 0, 0.5)',
                  }}
                />
              </div>
            </motion.div>

            {/* Priority Input */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="space-y-2"
            >
              <label className="flex items-center gap-2 text-sm text-gray-300 ml-1">
                <Target className="w-4 h-4 text-[#27F2D3]" />
                Priority Objectives
              </label>
              <div className="relative group">
                <Input
                  value={priority}
                  onChange={(e) => setPriority(e.target.value)}
                  placeholder="e.g., time,cost,carbon"
                  className="h-12 rounded-xl border-2 border-[#5B2EFF]/30 bg-black/40 backdrop-blur-md text-white placeholder:text-gray-500 transition-all duration-300 focus:border-[#27F2D3] focus:shadow-[0_0_20px_rgba(39,242,211,0.3)]"
                  style={{
                    boxShadow: 'inset 0 2px 8px rgba(0, 0, 0, 0.5)',
                  }}
                />
              </div>
              <p className="text-xs text-gray-500 ml-1">Separate multiple objectives with commas</p>
            </motion.div>

            {/* Generate Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="pt-4"
            >
              <Button
                onClick={handleGenerate}
                disabled={!source || !destination || !priority || isGenerating}
                className="w-full h-14 rounded-xl relative overflow-hidden group disabled:opacity-50 disabled:cursor-not-allowed"
                style={{
                  background: 'linear-gradient(135deg, #5B2EFF 0%, #27F2D3 100%)',
                  boxShadow: `
                    0 4px 24px rgba(91, 46, 255, 0.4),
                    0 8px 32px rgba(39, 242, 211, 0.2),
                    inset 0 1px 0 rgba(255, 255, 255, 0.2)
                  `,
                }}
              >
                {/* Shimmer effect */}
                <motion.div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{
                    background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)',
                  }}
                  animate={{
                    x: ['-100%', '200%'],
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    repeatDelay: 0.5,
                  }}
                />
                
                <span className="relative z-10 flex items-center justify-center gap-2">
                  {isGenerating ? (
                    <>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                        className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                      />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Navigation className="w-5 h-5" />
                      Generate Route
                    </>
                  )}
                </span>
              </Button>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
