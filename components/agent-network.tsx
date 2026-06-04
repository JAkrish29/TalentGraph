"use client";

import { motion } from "framer-motion";

const nodes = ["Resume", "JD", "Design", "Voice", "Analysis", "Decision"];

export function AgentNetwork() {
  return (
    <div className="metric-grid min-h-72 border border-slate-800 bg-[#0b1018] p-4">
      <div className="grid grid-cols-2 gap-px bg-slate-800 sm:grid-cols-3">
        {nodes.map((node, index) => (
          <motion.div
            key={node}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.08 }}
            className="bg-[#0e141f] p-4"
          >
            <motion.div
              className="mb-3 size-2 rounded-full bg-teal"
              animate={{ scale: [1, 1.8, 1], opacity: [0.7, 1, 0.7] }}
              transition={{ repeat: Infinity, duration: 1.8, delay: index * 0.2 }}
            />
            <div className="text-sm font-semibold">{node} Agent</div>
            <div className="mt-1 text-xs text-slate-400">trace active</div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
