import React, { useRef } from 'react';
import { gsap } from 'gsap';

const TiltCard = ({ children, className = '', style = {} }) => {
    const cardRef = useRef(null);
    const innerRef = useRef(null);

    const handleMouseMove = (e) => {
        const card = cardRef.current;
        if (!card) return;
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -8; // sedikit kurangi rotasi supaya aman
        const rotateY = ((x - centerX) / centerX) * 8;

        // Animasi pada wrapper luar saja
        gsap.to(card, {
            duration: 0.35,
            rotateX,
            rotateY,
            scale: 1.03,
            transformPerspective: 900,
            ease: 'power2.out',
        });
    };

    const handleMouseLeave = () => {
        const card = cardRef.current;
        if (!card) return;
        gsap.to(card, {
            duration: 0.35,
            rotateX: 0,
            rotateY: 0,
            scale: 1,
            ease: 'power2.out',
        });
    };

    /**
     * Important style rules applied here:
     * - display: inline-block  -> prevents wrapper forcing new line
     * - verticalAlign: middle  -> aligns with siblings (buttons) vertically
     * - willChange: transform  -> performance hint for smoother animation
     * - pointerEvents: auto    -> keep interactions
     *
     * The inner wrapper (innerRef) centers the content and has translateZ
     * so children appear visually above but DO NOT inherit rotation.
     */
    const outerStyle = {
        display: 'inline-block',
        verticalAlign: 'middle',
        transformStyle: 'preserve-3d',
        willChange: 'transform',
        // ensure scale/rotate doesn't change layout size
        backfaceVisibility: 'hidden',
        ...style,
    };

    const innerStyle = {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        // keep inner full height so buttons align vertically inside wrapper
        height: '100%',
        width: '100%',
        // small translateZ to make content pop but NOT rotate
        transform: 'translateZ(36px)',
        backfaceVisibility: 'hidden',
        pointerEvents: 'none', // let buttons receive pointer events (we re-enable per-child)
    };

    return (
        <div
            ref={cardRef}
            className={className}
            style={outerStyle}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
        >
            <div ref={innerRef} style={innerStyle}>
                {/* enable pointer events for direct children (buttons/links) */}
                <div style={{ pointerEvents: 'auto', width: '100%' }}>
                    {children}
                </div>
            </div>
        </div>
    );
};

export default TiltCard;
