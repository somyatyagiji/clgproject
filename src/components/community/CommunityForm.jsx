import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HiSparkles } from "react-icons/hi";

export default function CommunityForm({ showForm, setShowForm }) {
    const [submitted, setSubmitted] = useState(false);
    return (
        <AnimatePresence>
            {showForm && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/70 backdrop-blur-sm px-4"
                >
                    {/* Background Glow */}
                    <div className="absolute top-20 left-20 w-40 h-40 bg-blue-500/20 blur-[100px] rounded-full"></div>

                    <div className="absolute bottom-20 right-20 w-40 h-40 bg-purple-500/20 blur-[100px] rounded-full"></div>

                    {/* Popup */}
                    <motion.div
                        initial={{
                            scale: 0.8,
                            opacity: 0,
                            y: 50,
                        }}
                        animate={{
                            scale: 1,
                            opacity: 1,
                            y: 0,
                        }}
                        exit={{
                            scale: 0.8,
                            opacity: 0,
                        }}
                        transition={{
                            duration: 0.4,
                        }}
                        className="
relative
w-full
max-w-4xl
max-h-[90vh]
overflow-y-auto
bg-slate-950
border
border-blue-500/20
rounded-2xl
sm:rounded-3xl
p-4
sm:p-6
md:p-8
shadow-[0_0_50px_rgba(59,130,246,0.2)]
"
                    >
                        {/* Close Button */}
                        <button
                            onClick={() => setShowForm(false)}
                            className="
absolute
top-3
right-3
sm:top-5
sm:right-5
w-10
h-10
flex
items-center
justify-center
rounded-full
bg-slate-900
text-slate-400
hover:text-white
"
                        >
                            ✕
                        </button>

                        {/* Animated Sparkles */}
                        <motion.div
                            animate={{
                                x: [0, 30, 0],
                                y: [0, -20, 0],
                            }}
                            transition={{
                                repeat: Infinity,
                                duration: 4,
                            }}
                            className="absolute top-8 right-16 text-blue-400"
                        >
                            <HiSparkles size={28} />
                        </motion.div>

                        <motion.div
                            animate={{
                                x: [0, -30, 0],
                                y: [0, 20, 0],
                            }}
                            transition={{
                                repeat: Infinity,
                                duration: 5,
                            }}
                            className="absolute bottom-8 left-10 text-purple-400"
                        >
                            <HiSparkles size={24} />
                        </motion.div>

                        {/* Header */}
                        <div className="text-center">
                            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white">
                                🚀 Join Nestlytics
                            </h2>

                            <p className="text-sm sm:text-base text-slate-400 mt-3 max-w-xl mx-auto">
                                To access this resource, please join our community first.
                            </p>
                        </div>

                        {/* Temporary Form */}

                        <form
                            className="mt-8 space-y-4"
                            onSubmit={(e) => {
                                e.preventDefault();
                                setSubmitted(true);
                            }}
                        >
                            <input
                                type="text"
                                placeholder="Full Name"
                                className="w-full p-4 rounded-xl bg-slate-900 border border-slate-700 text-white"
                            />

                            <input
                                type="email"
                                placeholder="Email Address"
                                className="w-full p-3 sm:p-4 rounded-xl bg-slate-900 border border-slate-700 text-white focus:border-blue-500 outline-none"
                            />

                            <input
                                type="text"
                                placeholder="College Name"
                                className="w-full p-4 rounded-xl bg-slate-900 border border-slate-700 text-white"
                            />

                            <textarea
                                rows="4"
                                placeholder="Why do you want to join Nestlytics?"
                                className="w-full p-4 rounded-xl bg-slate-900 border border-slate-700 text-white resize-none"
                            />

                            <button
                                type="submit"
                                className="
w-full
py-3
sm:py-4
rounded-xl
bg-blue-600
hover:bg-blue-500
transition-all
duration-300
font-semibold
text-white
hover:scale-[1.02]
"
                            >
                                Submit Application 🚀
                            </button>
                        </form>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
