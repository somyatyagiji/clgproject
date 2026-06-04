import { useState, useEffect } from "react";
import {
    motion,
    useAnimation,
    AnimatePresence,
} from "framer-motion";
import { FaLinkedin, FaGithub } from "react-icons/fa";
import { teamMembers } from "../../data/teamData";

export default function TeamOrbit() {
    const [activeIndex, setActiveIndex] = useState(0);

    const [activeMember, setActiveMember] = useState(
        teamMembers[0]
    );
    const outerControls = useAnimation();
    const innerControls = useAnimation();
    const innerImageControls = useAnimation();
    const outerImageControls = useAnimation();

    useEffect(() => {
        const interval = setInterval(() => {
            setActiveIndex((prev) => {
                const next =
                    prev === teamMembers.length - 1
                        ? 0
                        : prev + 1;

                setActiveMember(teamMembers[next]);

                return next;
            });
        }, 5000);

        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        innerControls.start({
            rotate: 360,
            transition: {
                duration: 40,
                repeat: Infinity,
                ease: "linear",
            },
        });

        outerControls.start({
            rotate: -360,
            transition: {
                duration: 35,
                repeat: Infinity,
                ease: "linear",
            },
        });

        innerImageControls.start({
            rotate: -360,
            transition: {
                duration: 40,
                repeat: Infinity,
                ease: "linear",
            },
        });

        outerImageControls.start({
            rotate: 360,
            transition: {
                duration: 35,
                repeat: Infinity,
                ease: "linear",
            },
        });
    }, []);

    const selectMember = (member) => {
        const index = teamMembers.findIndex(
            (m) => m.id === member.id
        );

        setActiveIndex(index);
        setActiveMember(member);
    };

    const leadership = teamMembers.filter(
        (member) => member.category === "Leadership"
    );

    const community = teamMembers.filter(
        (member) => member.category === "Community"
    );

    return (
        <section className="section-padding px-6">
            <div className="container-custom">

                {/* Heading */}
                <div className="text-center mb-20">

                    <span className="text-blue-400 uppercase tracking-widest text-sm">
                        Our People
                    </span>

                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold gradient-text mt-4">
                        The Minds Behind Nestlytics
                    </h2>

                    <p className="text-slate-400 mt-4 max-w-2xl mx-auto">
                        Leaders, mentors and contributors working together
                        to help students grow.
                    </p>

                </div>

                {/* Layout */}
                <div className="grid lg:grid-cols-2 gap-16 items-center">

                    {/* Orbit Section */}
                    <div className="flex justify-center order-1 lg:order-2">

                        <div className="relative w-[350px] h-[350px] sm:w-[500px] sm:h-[500px]">

                            {/* Outer Ring */}
                            <div className="absolute inset-0 rounded-full border border-blue-500/20" />

                            {/* Inner Ring */}
                            <div className="absolute inset-16 rounded-full border border-purple-500/20" />

                            {/* Center Member */}
                            <motion.img
                                key={activeMember.id}
                                initial={{
                                    opacity: 0,
                                    scale: 0.8,
                                }}
                                animate={{
                                    opacity: 1,
                                    scale: 1,
                                }}
                                transition={{
                                    duration: 0.5,
                                }}
                                src={activeMember.image}
                                alt={activeMember.name}
                                className="absolute w-28 h-28 sm:w-40 sm:h-40 object-cover rounded-full border-4 border-blue-500 shadow-[0_0_30px_rgba(59,130,246,0.5)] left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20"
                            />

                            {/* Leadership Ring */}

                            <motion.div
                                animate={innerControls}
                                className="absolute inset-0"
                            >
                                {leadership.map((member, index) => {
                                    const angle = (index / leadership.length) * Math.PI * 2;
                                    const radius = 120;

                                    const x = Math.cos(angle) * radius;
                                    const y = Math.sin(angle) * radius;

                                    return (
                                        <motion.img
                                            key={member.id}
                                            src={member.image}
                                            alt={member.name}
                                            onClick={() => {
                                                console.log(member.name);
                                                selectMember(member);
                                            }}
                                            animate={innerImageControls}
                                            className="absolute w-14 h-14 rounded-full object-cover border-2 border-purple-500 cursor-pointer hover:scale-110 transition z-30"
                                            style={{
                                                left: `calc(50% + ${x}px - 28px)`,
                                                top: `calc(50% + ${y}px - 28px)`,
                                                pointerEvents: "auto",
                                            }}
                                        />
                                    );
                                })}
                            </motion.div>

                            {/* Community Ring */}
                            <motion.div
                                animate={outerControls}
                                className="absolute inset-0"
                            >
                                {community.map((member, index) => {
                                    const angle = (index / community.length) * Math.PI * 2;
                                    const radius = 220;

                                    const x = Math.cos(angle) * radius;
                                    const y = Math.sin(angle) * radius;

                                    return (
                                        <motion.img
                                            key={member.id}
                                            src={member.image}
                                            alt={member.name}
                                            onClick={() => selectMember(member)}
                                            animate={outerImageControls}
                                            className="absolute w-12 h-12 rounded-full object-cover border border-slate-500 cursor-pointer hover:scale-110 transition"
                                            style={{
                                                left: `calc(50% + ${x}px - 24px)`,
                                                top: `calc(50% + ${y}px - 24px)`,
                                            }}
                                        />
                                    );
                                })}
                            </motion.div>
                        </div>

                    </div>

                    {/* Profile Panel */}

                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeMember.id}
                            initial={{
                                opacity: 0,
                                x: -60,
                                scale: 0.95,
                            }}
                            animate={{
                                opacity: 1,
                                x: 0,
                                scale: 1,
                            }}
                            transition={{
                                duration: 0.6,
                                ease: "easeInOut",
                            }}
                            className="space-y-6 order-2 lg:order-1"
                        >

                            {/* Name Card */}
                            <div className="glass-card rounded-2xl p-6 text-center border border-blue-500/20 shadow-[0_0_25px_rgba(59,130,246,0.15)]">

                                <p className="text-blue-400 text-sm uppercase">
                                    Profile
                                </p>
                                <div className="flex justify-center mb-5">
                                    <img
                                        src={activeMember.image}
                                        alt={activeMember.name}
                                        className="w-24 h-24 rounded-full border-4 border-blue-500"
                                    />
                                </div>

                                <h3 className="text-3xl font-bold text-white mt-3">
                                    {activeMember.name}
                                </h3>

                                <div className="mt-4 flex justify-center">
                                    <span className="bg-blue-500/20 text-blue-400 px-4 py-2 rounded-full text-sm">
                                        {activeMember.role}
                                    </span>
                                </div>

                            </div>

                            {/* About */}
                            <div className="glass-card rounded-2xl p-6 text-center border border-blue-500/20 shadow-[0_0_25px_rgba(59,130,246,0.15)]">

                                <p className="text-blue-400 text-sm uppercase">
                                    About
                                </p>

                                <p className="text-slate-300 mt-4 leading-relaxed italic text-lg">
                                    {activeMember.bio}
                                </p>

                            </div>






                            {/* Links */}
                            <div className="glass-card rounded-2xl p-6 text-center border border-blue-500/20 shadow-[0_0_25px_rgba(59,130,246,0.15)]">

                                <p className="text-blue-400 text-sm uppercase mb-4">
                                    Connect
                                </p>

                                <div className="flex justify-center gap-4">

                                    <a
                                        href={activeMember.linkedin}
                                        className="bg-blue-600 px-5 py-3 rounded-xl hover:scale-105 transition-all duration-300 text-white flex items-center gap-2"
                                    >
                                        <FaLinkedin />
                                        LinkedIn
                                    </a>

                                    <a
                                        href={activeMember.github}
                                        className="border border-slate-700 px-5 py-3 rounded-xl hover:scale-105 transition-all duration-300 text-white flex items-center gap-2"
                                    >
                                        <FaGithub />
                                        GitHub
                                    </a>

                                </div>

                            </div>

                        </motion.div>
                    </AnimatePresence>

                </div>

            </div>
        </section>
    );
}