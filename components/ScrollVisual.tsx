"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Ensure ScrollTrigger is registered before use
if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
}

export default function ScrollVisual() {
    const containerRef = useRef<HTMLElement>(null);
    const visualRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        // Context for easy GSAP cleanup
        const ctx = gsap.context(() => {
            // Pin the visual and scrub transforms
            gsap.to(visualRef.current, {
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top top",
                    end: "+=1000",
                    scrub: true,
                    pin: true,
                },
                y: 150,                // vertical translation
                scale: 1.1,            // slight scale
                rotation: 5,           // slight rotate
                ease: "none",
            });
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={containerRef}
            className="relative w-full h-screen flex items-center justify-center bg-black overflow-hidden"
        >
            <div
                ref={visualRef}
                className="relative w-[90vw] md:w-[60vw] h-[50vh] md:h-[70vh] rounded-3xl overflow-hidden shadow-2xl shadow-white/5 border border-white/10"
                style={{ willChange: "transform" }}
            >
                {/* Abstract Gradient Object / Car placeholder */}
                <div className="absolute inset-0 bg-gradient-to-br from-neutral-800 via-neutral-900 to-black">
                    <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>

                    {/* Abstract glowing sphere */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 md:w-96 md:h-96 rounded-full bg-white/5 blur-3xl pointer-events-none"></div>

                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <div className="w-32 h-1 bg-white/30 rounded-full mb-8 opacity-50"></div>
                        <p className="text-white/40 tracking-[0.5em] text-xs uppercase font-medium">Concept Vehicle Model</p>
                        <h2 className="text-3xl md:text-5xl font-light tracking-widest text-white/90 mt-4">AERO-X</h2>
                    </div>
                </div>
            </div>
        </section>
    );
}
