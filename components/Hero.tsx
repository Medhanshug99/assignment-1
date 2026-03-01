"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
}

export default function Hero() {
    const containerRef = useRef<HTMLElement>(null);

    const text = "WELCOME ITZFIZZ";
    const stats = [
        { label: "Client Satisfaction", value: "98%" },
        { label: "Projects Delivered", value: "120+" },
        { label: "Average Rating", value: "4.9★" },
    ];

    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline();

            tl.from(".hero-char", {
                opacity: 0,
                y: 30,
                duration: 1.2,
                stagger: 0.05,
                ease: "power3.out",
            })
                .from(".hero-stat", {
                    opacity: 0,
                    y: 20,
                    duration: 1,
                    stagger: 0.15,
                    ease: "power2.out",
                }, "-=0.8");

            const scrollTl = gsap.timeline({
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top top",
                    end: "+=1200",
                    scrub: true,
                    pin: true,
                    anticipatePin: 1
                }
            });

            scrollTl.to(".scroll-visual", {
                y: "30vh",
                scale: 1.8,
                rotation: 0,
                ease: "none"
            });

        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={containerRef}
            className="relative min-h-screen flex flex-col items-center justify-start pt-[15vh] bg-black overflow-hidden w-full"
        >
            <div className="z-20 text-center px-4 md:px-8 relative">
                <h1
                    className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-medium tracking-[0.2em] md:tracking-[0.4em] mb-16 text-white uppercase flex flex-wrap justify-center relative z-20 drop-shadow-xl"
                    aria-label={text}
                >
                    {text.split("").map((char, index) => (
                        <span
                            key={index}
                            className={`hero-char inline-block ${char === " " ? "w-4 md:w-8" : ""}`}
                            style={{ willChange: "transform, opacity" }}
                            aria-hidden="true"
                        >
                            {char}
                        </span>
                    ))}
                </h1>

                <div className="flex flex-col md:flex-row items-center justify-center gap-12 md:gap-24 opacity-90 relative z-20">
                    {stats.map((stat, i) => (
                        <div
                            key={i}
                            className="hero-stat flex flex-col items-center drop-shadow-2xl"
                            style={{ willChange: "transform, opacity" }}
                        >
                            <span className="text-4xl md:text-6xl font-light text-white tracking-widest mb-3">{stat.value}</span>
                            <span className="text-xs md:text-sm text-neutral-400 uppercase tracking-[0.3em] font-medium drop-shadow-md">{stat.label}</span>
                        </div>
                    ))}
                </div>
            </div>

            <div className="absolute -bottom-[20%] left-0 w-full flex justify-center pointer-events-none z-10">
                <div
                    className="scroll-visual w-[350px] md:w-[850px] relative transform-gpu"
                    style={{ willChange: "transform" }}
                >
                    <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-transparent z-10 h-32"></div>
                    <img
                        src="/car.jpg"
                        alt="Sports Car"
                        className="w-full h-auto object-cover rounded-t-[3rem] opacity-70 drop-shadow-[0_0_50px_rgba(255,255,255,0.1)]"
                    />
                </div>
            </div>

            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.03)_0%,transparent_100%)] pointer-events-none z-0"></div>
        </section>
    );
}
