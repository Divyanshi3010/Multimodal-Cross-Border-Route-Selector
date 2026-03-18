import { useState } from 'react';
import { motion } from 'framer-motion';
import { InputPanel } from './components/InputPanel';
import { GraphPanel } from './components/GraphPanel';
import { ResultsPanel, RouteResult } from './components/ResultsPanel';
import { Separator } from './components/ui/separator';
import { Sparkles } from 'lucide-react';

const API = "http://localhost:5000"; // ✅ backend base URL

export default function App() {
  const [hasGeneratedRoute, setHasGeneratedRoute] = useState(false);
  const [routeData, setRouteData] = useState({
    source: "",
    destination: "",
    priority: "",
  });

  const [results, setResults] = useState<RouteResult[]>([]); // ✅ store backend results
  const [graphUrl, setGraphUrl] = useState<string | undefined>(); // ✅ store graph PNG URL
  const [error, setError] = useState<string | null>(null);

  // ✅ THIS FUNCTION NOW CALLS THE BACKEND
  const handleGenerateRoute = async (source: string, destination: string, priority: string) => {
    try {
      setError(null);
      setHasGeneratedRoute(false);

      const response = await fetch(`${API}/api/route/optimize`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ source, destination, priority }),
      });

      const data = await response.json();

      if (!response.ok) throw new Error(data.error || "Backend failed");

      // ✅ update state from backend response
      setRouteData({
        source: data.source,
        destination: data.destination,
        priority: data.priority,
      });

      setResults(data.results);
      setGraphUrl(`${API}${data.graph_image_url}&ts=${Date.now()}`); // cache bypass

      setHasGeneratedRoute(true);

    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div
      className="min-h-screen relative overflow-x-hidden overflow-y-auto"
      style={{
        background: 'linear-gradient(135deg, #040B18 0%, #0A1A3F 50%, #000000 100%)',
      }}
    >

      {/* Background animation */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ x: [0, 100, 0], y: [0, -100, 0], scale: [1, 1.2, 1] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-20 blur-3xl"
          style={{ background: "radial-gradient(circle, #5B2EFF, transparent)" }}
        />
      </div>

      {/* MAIN CONTENT */}
      <div className="relative z-10 min-h-screen p-8 pb-16">

        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-8 flex-shrink-0"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                className="w-12 h-12 rounded-xl flex items-center justify-center"
                style={{
                  background: 'linear-gradient(135deg, #5B2EFF, #27F2D3)',
                  boxShadow: '0 0 30px rgba(39, 242, 211, 0.4)',
                }}
              >
                <Sparkles className="w-6 h-6 text-white" />
              </motion.div>
              <div>
                <h1 className="text-white tracking-tight" style={{ textShadow: '0 0 30px rgba(91, 46, 255, 0.5)' }}>
                  Multimodal Multi-Objective Route Selector
                </h1>
                <p className="text-sm text-gray-400 mt-1">Advanced routing optimization powered by AI</p>
              </div>
            </div>
          </div>
        </motion.header>

        {/* Layout */}
        <div className="grid grid-cols-5 gap-6 min-h-[calc(100vh-180px)]">

          {/* Input Section */}
          <div className="col-span-2">
            <InputPanel onGenerateRoute={handleGenerateRoute} />
            {error && <p className="text-red-400 mt-2">{error}</p>}
          </div>

          {/* Graph + Results */}
          <div className="col-span-3 flex flex-col gap-6">

            {/* Graph */}
            <div className="flex-1 min-h-[400px]">
              <GraphPanel hasData={hasGeneratedRoute} imageUrl={graphUrl} />
            </div>

            <div className="relative h-px flex-shrink-0">
              <Separator
                className="h-px"
                style={{
                  background: 'linear-gradient(90deg, transparent, rgba(91, 46, 255, 0.5), transparent)',
                  boxShadow: '0 0 10px rgba(91, 46, 255, 0.3)',
                }}
              />
            </div>

            {/* Results */}
            <div className="flex-1 min-h-[400px]">
              <ResultsPanel
                hasData={hasGeneratedRoute}
                source={routeData.source}
                destination={routeData.destination}
                priority={routeData.priority}
                results={results}     // ✅ NOW PASSING REAL RESULTS
              />
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
