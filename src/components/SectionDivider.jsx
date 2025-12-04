import React from 'react';

const SectionDivider = () => {
    return (
        <div style={{
            width: '100%',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            padding: '0 2rem',
            position: 'relative',
            zIndex: 10
        }}>
            <div style={{
                width: '100%',
                maxWidth: '1200px',
                height: '1px',
                background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent)',
            }}></div>
        </div>
    );
};

export default SectionDivider;
