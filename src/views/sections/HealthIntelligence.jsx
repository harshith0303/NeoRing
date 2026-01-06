import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { healthMetrics } from '../../models/healthMetrics';

const Card = ({ metric, index, range, targetScale }) => {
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
                background: '#111',
                borderRadius: '32px',
                border: '1px solid rgba(255,255,255,0.1)',
                overflow: 'hidden',
                display: 'flex',
                boxShadow: '0 50px 100px -20px rgba(0,0,0,0.5)',
                transformOrigin: "top center",
                position: 'relative'
            }}>
                {/* Left: Text Content */}
                <div style={{ flex: 1, padding: '4rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }} className="card-content">
                    <h3 style={{ fontSize: '1.5rem', color: 'var(--color-electric-blue)', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                        {metric.id}
                    </h3>
                    <h2 style={{ fontSize: '3.5rem', marginBottom: '1rem', fontFamily: 'var(--font-family-display)' }}>
                        {metric.title}
                    </h2>
                    <h4 style={{ fontSize: '2rem', marginBottom: '2rem', color: '#fff' }}>
                        {metric.value}
                    </h4>
                    <p style={{ color: 'var(--color-text-dim)', fontSize: '1.1rem', lineHeight: 1.6 }}>
                        {metric.description}
                    </p>
                </div>

                {/* Right: Screenshot Image */}
                <div style={{ flex: 1, background: '#000', position: 'relative' }} className="card-image">
                    <img
                        src={metric.image}
                        alt={metric.title}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                    <div style={{
                        position: 'absolute',
                        inset: 0,
                        background: 'linear-gradient(to right, #111 0%, transparent 20%)'
                    }} />
                </div>
            </motion.div>
        </div>
    );
};

const HealthIntelligence = () => {
    return (
        <section id="features" style={{ background: 'transparent' }}>
            <div className="container" style={{ padding: '8rem 0' }}>
                <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                    <h2 style={{ fontSize: 'clamp(2.5rem, 4vw, 4rem)', marginBottom: '1rem' }}>
                        Always Measuring. <span className="gradient-text">Always Caring.</span>
                    </h2>
                </div>

                <div style={{ position: 'relative' }}>
                    {healthMetrics.map((metric, index) => {
                        const targetScale = 1 - ((healthMetrics.length - index) * 0.05);
                        return (
                            <Card
                                key={metric.id}
                                metric={metric}
                                index={index}
                                range={[index * 0.25, 1]}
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
                        flex-direction: column-reverse; /* Image on top */
                        transform: none !important; /* Disable scale effect on mobile */
                    }
                    .card-content { padding: 2rem !important; }
                    .card-image { height: 300px; }
                }
            `}</style>
        </section>
    );
};

export default HealthIntelligence;
