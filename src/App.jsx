import { useState, useEffect, useRef } from "react";
import Confetti from "react-confetti";
import { FaUserFriends } from "react-icons/fa";
import { motion } from "framer-motion";

function FloatingInput({ value, onChange }) {
  return (
    <div className="relative w-full mb-6">
      <FaUserFriends className="absolute left-4 top-4 text-indigo-600 text-lg" />

      <input
        type="text"
        value={value}
        onChange={onChange}
        className="w-full h-14 pl-12 pr-4 rounded-2xl bg-white/80 border border-white/40 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-gray-800 peer"
        placeholder=" "
      />

      <label className="absolute left-12 top-4 text-gray-500 text-sm transition-all
        peer-placeholder-shown:top-4
        peer-focus:top-1
        peer-focus:text-xs
        peer-focus:text-indigo-600">
        Friend Name
      </label>
    </div>
  );
}

function App() {
  const [name, setName] = useState("");
  const [screen, setScreen] = useState("start");
  const [yesSize, setYesSize] = useState(1);
  const [noPosition, setNoPosition] = useState({ top: "65%", left: "45%" });
  const [messageIndex, setMessageIndex] = useState(0);
  const [showNote, setShowNote] = useState(false);

  const audioRef = useRef(null);

  const funnyMessages = [
    "Are you sure? 😒",
    "Friends don’t say no! 😤",
    "I’ll steal your snacks! 🍟",
    "Think again! 😎",
    "You can’t escape friendship! 🤝"
  ];

  const moveNoButton = () => {
    setNoPosition({
      top: Math.random() * 60 + "%",
      left: Math.random() * 60 + "%"
    });

    setYesSize(prev => prev + 0.15);
    setMessageIndex(prev => (prev + 1) % funnyMessages.length);
  };

  const handleAccept = () => {
    setScreen("celebrate");
    audioRef.current?.play();
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 via-purple-600 to-blue-600 relative overflow-hidden p-4">

      {/* Animated Background Glow */}
      <div className="absolute w-72 h-72 bg-pink-400 opacity-30 blur-3xl rounded-full top-10 left-10"></div>
      <div className="absolute w-72 h-72 bg-blue-400 opacity-30 blur-3xl rounded-full bottom-10 right-10"></div>
      <div className="absolute w-72 h-72 bg-purple-400 opacity-30 blur-3xl rounded-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></div>

      {/* Music */}
      <audio ref={audioRef} src="/song.mp3" loop />

      {/* Confetti */}
      {screen === "celebrate" && <Confetti />}

      {/* Glass Mobile Card */}
      <div className="w-full max-w-sm min-h-[85vh] bg-white/20 backdrop-blur-2xl border border-white/30 rounded-[32px] shadow-[0_20px_60px_rgba(0,0,0,0.3)] p-6 text-center relative z-10 flex flex-col justify-center">

        {/* Back Button */}
        {screen !== "start" && (
          <button
            onClick={() => {
              setScreen("start");
              setShowNote(false);
            }}
            className="absolute left-4 top-4 text-sm bg-white/70 px-3 py-1 rounded-lg hover:bg-white transition"
          >
            ← Back
          </button>
        )}

        {/* START SCREEN */}
        {screen === "start" && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-3xl font-bold text-white mb-2">
              Friendship App 💙
            </h1>

            <p className="text-sm text-white/80 mb-6">
              Send a special friendship request
            </p>

            <FloatingInput
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <button
              onClick={() => setScreen("question")}
              className="w-full bg-gradient-to-r from-indigo-500 via-purple-500 to-blue-500 text-white py-3 rounded-2xl font-semibold shadow-lg hover:scale-105 active:scale-95 transition"
            >
              Continue ✨
            </button>
          </motion.div>
        )}

        {/* QUESTION SCREEN */}
        {screen === "question" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="relative"
          >
            <h2 className="text-2xl font-bold text-white mb-4">
              {name
                ? `${name}, will you be my Best Friend Forever?`
                : "Will you be my Best Friend Forever?"}
            </h2>

            <p className="text-white/90 mb-8 italic">
              {funnyMessages[messageIndex]}
            </p>

            <div className="flex justify-center gap-4 relative">
              <button
                onClick={handleAccept}
                style={{ transform: `scale(${yesSize})` }}
                className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-8 py-3 rounded-2xl text-lg shadow-xl transition"
              >
                Yes 🤝
              </button>

              <button
                onMouseEnter={moveNoButton}
                style={{ position: "absolute", ...noPosition }}
                className="bg-white text-gray-700 px-6 py-3 rounded-2xl shadow-lg"
              >
                No 😅
              </button>
            </div>
          </motion.div>
        )}

        {/* CELEBRATION SCREEN */}
        {screen === "celebrate" && (
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
          >
            <h1 className="text-3xl font-bold text-white mb-3">
              Best Friends Forever! 💙
            </h1>

            <p className="text-white/90 mb-4">
              {name
                ? `${name}, our friendship is strong and forever!`
                : "Our friendship is forever!"}
            </p>

            <div className="bg-white/80 rounded-xl p-4 mb-4 shadow-inner text-gray-700">
              <p className="text-sm italic">
                "A true friend is someone who walks in when the world walks out."
              </p>
            </div>

            <button
              onClick={() => setShowNote(true)}
              className="bg-gradient-to-r from-purple-500 to-indigo-600 text-white px-6 py-2 rounded-xl hover:scale-105 transition"
            >
              Open Friendship Note 💌
            </button>

            {showNote && (
              <div className="mt-4 bg-white/90 p-5 rounded-xl shadow-inner text-left text-gray-700">
                <h3 className="font-bold text-indigo-700 mb-2">
                  Friendship Note
                </h3>
                <p className="text-sm leading-relaxed">
                  Thank you for being there in my happy and tough times.
                  Our memories, laughter, and crazy moments mean everything.
                  No matter where life takes us,
                  our friendship will always stay strong. 💙
                </p>
              </div>
            )}
          </motion.div>
        )}
      </div>
    </div>
  );
}

export default App;
