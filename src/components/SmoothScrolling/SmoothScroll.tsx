import { useEffect, useRef } from "react";
import LocomotiveScroll, { ILocomotiveScrollOptions } from "locomotive-scroll";
import "locomotive-scroll/dist/locomotive-scroll.css";

interface ExtendedLocomotiveScrollOptions extends ILocomotiveScrollOptions {
    el: HTMLElement;
}

const SmoothScroll = ({ children }: { children: React.ReactNode }) => {
    const containerRef = useRef(null);

    useEffect(() => {
        const scroll = new LocomotiveScroll({
            el: containerRef.current!,
            smooth: true,
            // lerp = how much the scroll "catches up" each frame (0..1).
            //   ~0.08 feels smooth yet responsive.
            // multiplier = wheel speed. The old value (0.01) made the page feel
            //   frozen — you'd spin the wheel and barely move. 1 = natural.
            lerp: 0.08,
            multiplier: 1,
        } as ExtendedLocomotiveScrollOptions);

        return () => {
            scroll.destroy();
        };
    }, []);

    return (
        <div id="smooth-wrapper" data-scroll-container ref={containerRef}>
            {children}
        </div>
    );
};

export default SmoothScroll;
