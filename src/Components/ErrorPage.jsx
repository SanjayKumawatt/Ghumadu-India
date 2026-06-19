import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const ErrorPage = () => {
  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-6">
      <div className="text-center">
        
        {/* 404 Number */}
        <motion.h1
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-8xl md:text-9xl font-bold text-white"
        >
          404
        </motion.h1>

        {/* Title */}
        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-2xl md:text-4xl font-semibold text-gray-200 mt-4"
        >
          Oops! Page Not Found
        </motion.h2>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-gray-400 mt-4 max-w-lg mx-auto"
        >
          The page you are looking for doesn't exist or has been moved.
          Let's get you back on track.
        </motion.p>

        {/* Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-8"
        >
          <Link
            to="/"
            className="px-6 py-3 bg-white text-slate-900 rounded-xl font-medium hover:scale-105 transition-transform duration-300"
          >
            Back to Home
          </Link>
        </motion.div>

        {/* Floating Circle */}
        <motion.div
          animate={{
            y: [0, -20, 0],
          }}
          transition={{
            repeat: Infinity,
            duration: 3,
          }}
          className="w-32 h-32 bg-blue-500/20 blur-3xl rounded-full absolute top-20 left-1/2 -translate-x-1/2"
        />
      </div>
    </div>
  );
};

export default ErrorPage;