import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const careItems = [
    {
        id: '01',
        title: 'Family Monitoring',
        value: 'Real-time',
        description: 'Keep track of your loved ones\' vitals in real-time. Receive instant alerts for irregular heart rates, falls, or unusual inactivity.',
        image: '/images/app-care.png',
        color: '#00e5ff' // Cyan/Teal
    },
    {
        id: '02',
        title: 'Shared Wellness',
        value: 'Connected',
        description: 'Connect with friends, share achievements, and motivate each other towards better health in a secure, private circle.',
        image: '/images/Care.jpg',
        color: '#00ffa3' // Greenish
    }
];

const CareCard = ({ item, index, targetScale }) => {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start end', 'start start']
    });

    const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale]);

    return (
        <div className="sticky-card-wrapper" ref={containerRef} style={{
            height: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'sticky',
            top: 0
        }}>
            <motion.div className="sticky-card" style={{
                scale,
                width: '1000px',
                height: '500px',
                background: '#0a0a0a',
                borderRadius: '32px',
                border: `1px solid ${item.color}33`, // Transparent border based on color
                overflow: 'hidden',
                display: 'flex',
                boxShadow: `0 50px 100px -20px ${item.color}11`, // Subtle colored glow
                transformOrigin: "top center",
                position: 'relative'
            }}>
                {/* Left: Text Content */}
                <div style={{ flex: 1, padding: '4rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }} className="card-content">
                    <h3 style={{ fontSize: '1.5rem', color: item.color, marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                        {item.id}
                    </h3>
                    <h2 style={{ fontSize: '3.5rem', marginBottom: '1rem', fontFamily: 'var(--font-family-display)' }}>
                        {item.title}
                    </h2>
                    <h4 style={{ fontSize: '2rem', marginBottom: '2rem', color: '#fff' }}>
                        {item.value}
                    </h4>
                    <p style={{ color: 'var(--color-text-dim)', fontSize: '1.1rem', lineHeight: 1.6 }}>
                        {item.description}
                    </p>
                </div>

                {/* Right: Screenshot Image */}
                <div style={{ flex: 1, background: '#000', position: 'relative' }} className="card-image">
                    <img
                        src={item.image}
                        alt={item.title}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                    {/* Gradient Overlay for seamless blend */}
                    <div style={{
                        position: 'absolute',
                        inset: 0,
                        background: 'linear-gradient(to right, #0a0a0a 0%, transparent 20%)'
                    }} />
                </div>
            </motion.div>
        </div>
    );
};

const NeoCircle = () => {
    return (
        <section id="care" style={{ background: 'transparent' }}>
            <div className="container" style={{ padding: '8rem 0' }}>
                <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                    <h2 style={{ fontSize: 'clamp(3rem, 5vw, 4rem)', marginBottom: '1rem' }}>
                        Neo Care. <span style={{ color: '#00ffa3' }}>Better Together.</span>
                    </h2>
                    <p style={{ fontSize: '1.5rem', color: 'var(--color-text-dim)' }}>
                        Advanced remote monitoring for the whole family.
                    </p>
                </div>

                <div style={{ position: 'relative' }}>
                    {careItems.map((item, index) => {
                        const targetScale = 1 - ((careItems.length - index) * 0.05);
                        return (
                            <CareCard
                                key={item.id}
                                item={item}
                                index={index}
                                targetScale={1}
                            />
                        );
                    })}
                </div>
            </div>

            <style>{`
                @media (max-width: 900px) {
                    .sticky-card-wrapper { height: auto !important; position: static !important; margin-bottom: 2rem; }
                    .sticky-card { 
                        width: 100% !important; 
                        height: auto !important; 
                        flex-direction: column-reverse; 
                        transform: none !important;
                    }
                    .card-content { padding: 2rem !important; }
                    .card-image { height: 300px; }
                }
            `}</style>
        </section>
    );
};

export default NeoCircle;
