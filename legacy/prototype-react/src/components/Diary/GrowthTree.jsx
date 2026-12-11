import React from 'react';
import { motion } from 'framer-motion';

const GrowthTree = ({ level }) => {
    // Level 0: Seed, Level 1: Sprout, Level 2: Sapling, Level 3: Tree

    return (
        <div className="relative w-48 h-48 flex items-end justify-center">
            {/* Ground */}
            <div className="absolute bottom-0 w-32 h-4 bg-amber-800/50 rounded-full blur-sm" />

            {/* Tree Parts */}
            {level >= 0 && (
                <motion.div
                    initial={{ scale: 0 }} animate={{ scale: 1 }}
                    className="absolute bottom-2 w-4 h-4 bg-amber-700 rounded-full"
                />
            )}

            {level >= 1 && (
                <motion.div
                    initial={{ height: 0 }} animate={{ height: 40 }}
                    className="absolute bottom-4 w-2 bg-green-600 rounded-full origin-bottom"
                />
            )}

            {level >= 2 && (
                <>
                    <motion.div
                        initial={{ scale: 0 }} animate={{ scale: 1 }}
                        transition={{ delay: 0.2 }}
                        className="absolute bottom-12 -left-2 w-6 h-6 bg-green-500 rounded-full rounded-br-none"
                    />
                    <motion.div
                        initial={{ scale: 0 }} animate={{ scale: 1 }}
                        transition={{ delay: 0.3 }}
                        className="absolute bottom-10 -right-2 w-5 h-5 bg-green-500 rounded-full rounded-bl-none"
                    />
                </>
            )}

            {level >= 3 && (
                <motion.div
                    initial={{ scale: 0 }} animate={{ scale: 1 }}
                    transition={{ delay: 0.4 }}
                    className="absolute bottom-16 w-24 h-24 bg-green-500 rounded-full opacity-90 flex items-center justify-center"
                >
                    <div className="w-20 h-20 bg-green-400 rounded-full opacity-80" />
                </motion.div>
            )}
        </div>
    );
};

export default GrowthTree;
