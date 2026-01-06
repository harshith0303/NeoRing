import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const HeroSection = () => {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"]
    });

    const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
    const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
    const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.8]);

    return (
        <section ref={containerRef} style={{
            height: '100vh',
            position: 'relative',
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
        }}>
            {/* Background Elements */}


            <motion.div
                style={{ y, opacity, scale, position: 'relative', zIndex: 1, textAlign: 'center' }}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease: 'easeOut' }}
            >
                {/* Ring Image Placeholer - Replacing with available asset or simple CSS circle for now until image mapped */}
                <div style={{ height: '300px' }} /> {/* Spacer for the Ring3D */}

                <h1 className="gradient-text" style={{
                    fontSize: 'clamp(3rem, 5vw, 6rem)',
                    lineHeight: 1.1,
                    marginBottom: '1.5rem',
                    letterSpacing: '-0.03em'
                }}>
                    Neo Ring<br />
                    <span style={{ fontSize: '0.5em', fontWeight: 400, color: 'var(--color-text-dim)' }}>.Health at your fingertip.</span>
                </h1>

                <p style={{
                    color: 'var(--color-text-dim)',
                    maxWidth: '500px',
                    margin: '0 auto 3rem',
                    fontSize: '1.1rem',
                    lineHeight: 1.6
                }}>
                    Continuous health intelligence, real-time connection, and human-centric monitoring — all from a ring.
                </p>


            </motion.div>
        </section>
    );
};

export default HeroSection;
