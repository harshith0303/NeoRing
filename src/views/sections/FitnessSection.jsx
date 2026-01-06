import { motion } from 'framer-motion';

const activityItems = [
    { id: 1, title: 'Steps Tracking', description: 'Precision pedometer', image: '/images/Step count.jpg' },
    { id: 2, title: 'Active Calories', description: 'Metabolic burn rate', image: '/images/Running.jpg' },
    { id: 3, title: 'Distance & Route', description: 'GPS visualization', image: '/images/Location run.jpg' },
    { id: 4, title: 'Heart Rate Zones', description: 'Cardio intensity', image: '/images/HR.jpg' },
    // Duplicate for loop
    { id: 11, title: 'Steps Tracking', description: 'Precision pedometer', image: '/images/Step count.jpg' },
    { id: 21, title: 'Active Calories', description: 'Metabolic burn rate', image: '/images/Running.jpg' },
    { id: 31, title: 'Distance & Route', description: 'GPS visualization', image: '/images/Location run.jpg' },
    { id: 41, title: 'Heart Rate Zones', description: 'Cardio intensity', image: '/images/HR.jpg' },
];

const FitnessSection = () => {

    return (
        <section style={{ height: '100vh', position: 'relative', display: 'flex', alignItems: 'center', background: '#050505', overflow: 'hidden' }}>

            {/* Gradient Background */}
            <div style={{
                position: 'absolute',
                inset: 0,
                background: 'radial-gradient(circle at 20% 50%, rgba(41, 121, 255, 0.08), transparent 50%)',
                zIndex: 0
            }} />

            <div className="fitness-content" style={{ paddingLeft: '5vw', width: '30vw', zIndex: 2 }}>
                <h2 style={{ fontSize: 'clamp(2.5rem, 4vw, 3.5rem)', lineHeight: 1.1, marginBottom: '2rem' }}>
                    Move <br /> <span className="gradient-text">Smarter.</span>
                </h2>
                <p style={{ color: 'var(--color-text-dim)', fontSize: '1.1rem', marginBottom: '2rem' }}>
                    From daily steps to intense workouts, Neo Ring automatically detects your movement.
                </p>

                {/* Mobile only styles can be handled via CSS or conditional rendering if needed, 
                    but flexible width usually works. */}
            </div>

            <div className="fitness-marquee" style={{ width: '70vw', overflow: 'hidden', zIndex: 2 }}>
                <motion.div
                    style={{ display: 'flex', gap: '2rem' }}
                    animate={{ x: ["0%", "-50%"] }}
                    transition={{
                        repeat: Infinity,
                        ease: "linear",
                        duration: 30
                    }}
                >
                    {activityItems.map((item, index) => (
                        <div key={`${item.id}-${index}`} style={{
                            width: '280px',
                            height: '420px',
                            flexShrink: 0,
                            borderRadius: '24px',
                            overflow: 'hidden',
                            background: '#0a0a0a',
                            border: '1px solid rgba(255,255,255,0.05)',
                            position: 'relative'
                        }}>
                            <img
                                src={item.image}
                                alt={item.title}
                                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                            />

                            {/* Info Overlay */}
                            <div style={{
                                position: 'absolute',
                                bottom: 0,
                                left: 0,
                                width: '100%',
                                padding: '1.5rem',
                                background: 'linear-gradient(to top, rgba(0,0,0,0.95), rgba(0,0,0,0.5) 70%, transparent)',
                            }}>
                                <h3 style={{ fontSize: '1.2rem', marginBottom: '0.2rem' }}>{item.title}</h3>
                                <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.9rem' }}>{item.description}</p>
                            </div>
                        </div>
                    ))}
                </motion.div>
            </div>

            {/* Simple Responsive Style Injection */}
            <style>{`
                @media (max-width: 768px) {
                    section { flex-direction: column; justify-content: center; height: auto; padding: 4rem 0; }
                    .fitness-content { width: 100% !important; padding: 0 2rem !important; margin-bottom: 2rem; text-align: center; }
                    .fitness-marquee { width: 100% !important; }
                }
            `}</style>
        </section>
    );
};

export default FitnessSection;
