import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const renderText = (text, className, baseWeight = 300) => {
    return [...text].map((char, i) => (
        <span
            key={i}
            className={className}
            style={{ fontVariationSettings: `'wght' ${baseWeight}` }}
        >
            {char === " " ? "\u00A0" : char}
        </span>
    ));
};

const animateLetter = (letter, weight = 800, duration = 0.3) => {
    gsap.to(letter, {
        duration,
        ease: "power2.out",
        fontVariationSettings: `'wght' ${weight}`,
    });
};

const setupTextHover = (container, min = 200, max = 900, base = 300) => {
    if (!container) return () => { };

    const letters = container.querySelectorAll("span");

    // set base weight
    letters.forEach((letter) => animateLetter(letter, base, 0));

    const handleMove = (e) => {
        const { left } = container.getBoundingClientRect();
        const mouseX = e.clientX - left;

        letters.forEach((letter) => {
            const { left: x, width: w } = letter.getBoundingClientRect();
            const center = x - left + w / 2;

            const dist = Math.abs(mouseX - center);
            const intensity = Math.exp(-(dist ** 2) / 2000);

            const weight = min + (max - min) * intensity;

            animateLetter(letter, weight, 0.2);
        });
    };

    const reset = () => {
        letters.forEach((letter) => animateLetter(letter, base));
    };

    container.addEventListener("mousemove", handleMove);
    container.addEventListener("mouseleave", reset);

    return () => {
        container.removeEventListener("mousemove", handleMove);
        container.removeEventListener("mouseleave", reset);
    };
};

const Welcome = () => {
    const titleRef = useRef(null);
    const subtitleRef = useRef(null);

    useGSAP(() => {
        const t = setupTextHover(titleRef.current, 300, 1000, 300);
        const s = setupTextHover(subtitleRef.current, 200, 700, 200);

        return () => {
            t && t();
            s && s();
        };
    }, []);

    return (
        <section id="welcome">
            <p ref={subtitleRef}>
                {renderText(
                    "Hey, I'm Navneet! Welcome to my",
                    'text-3xl font-georama', 
                    900)}
            </p>

            <h1 ref={titleRef} >
                {renderText(
                    "portfolio",
                    "mt-7 text-9xl font-georama italic font-georama",
                    )}
            </h1>

            <div className="small-screen">
                <p>This portfolio is designed for desktop/tablet screens on;y.</p>
            </div>
        </section>
    );
};

export default Welcome;
