import { motion } from 'framer-motion';

const WomenHealth = () => {
    return (
        <section style={{ padding: '10rem 0', background: 'rgba(8,8,8,0.95)' }}>
            <div className="container" style={{ display: 'flex', alignItems: 'center', gap: '4rem', flexWrap: 'wrap-reverse' }}>
                <motion.div
                    style={{ flex: 1, minWidth: '300px' }}
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="glass-panel" style={{
                        width: '100%',
                        height: '400px',
                        borderRadius: '24px',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center',
                        alignItems: 'center',
                        background: 'linear-gradient(135deg, rgba(20,20,20,0.8), rgba(10,10,10,0.9))',
                        border: '1px solid rgba(255,255,255,0.05)',
                        position: 'relative',
                        overflow: 'hidden'
                    }}>
                        <div style={{
                            position: 'absolute',
                            inset: 0,
                            background: 'radial-gradient(circle at 30% 20%, rgba(254, 207, 239, 0.1), transparent 50%)',
                        }} />

                        <div style={{ zIndex: 1, padding: '2rem' }}>
                            <h3 style={{ fontSize: '2.5rem', marginBottom: '0.5rem', color: '#FECFEF', textAlign: 'center' }}>
                                Cycle Intelligence
                            </h3>
                            <p style={{ color: 'var(--color-text-dim)', textAlign: 'center' }}>
                                Advanced tracking.
                            </p>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    style={{ flex: 1, minWidth: '300px' }}
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    <h2 style={{ fontSize: '3.5rem', marginBottom: '2rem', fontFamily: 'var(--font-family-display)' }}>
                        Designed for <br />
                        <span style={{
                            background: 'linear-gradient(135deg, #FF9A9E 0%, #FECFEF 100%)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent'
                        }}>Every Body.</span>
                    </h2>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                        {[
                            { title: 'Data Privacy', desc: 'Your cycle data is encrypted and stored locally.' },
                            { title: 'Temperature Trends', desc: 'Precise sensors detect subtle shifts.' },
                            { title: 'Symptom Logging', desc: 'Track mood, energy, and physical changes.' }
                        ].map((item, i) => (
                            <div key={i} style={{ paddingLeft: '2rem', borderLeft: '1px solid rgba(255,255,255,0.1)' }}>
                                <h4 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', color: '#FECFEF' }}>{item.title}</h4>
                                <p style={{ color: 'var(--color-text-dim)' }}>{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default WomenHealth;
