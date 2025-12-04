import React from 'react';

const BackgroundBlob = ({ top, left, right, bottom, color = 'rgba(99,102,241,0.15)', size = '500px' }) => {
    const style = {
        position: 'absolute',
        top: top,
        left: left,
        right: right,
        bottom: bottom,
        width: size,
        height: size,
        background: `radial-gradient(circle, ${color} 0%, rgba(10,10,10,0) 70%)`,
        borderRadius: '50%',
        zIndex: 0,
        filter: 'blur(50px)',
        pointerEvents: 'none', // Ensure it doesn't block clicks
    };

    return <div style={style}></div>;
};

export default BackgroundBlob;
