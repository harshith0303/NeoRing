import { motion } from 'framer-motion';

const InvestorSection = () => {
    return (
        <section id="investors" style={{
            padding: '8rem 0',
            background: 'linear-gradient(to bottom, #050505 0%, #0a1020 100%)',
            textAlign: 'center'
        }}>
            <div className="container">
                <h2 style={{ fontSize: '3rem', marginBottom: '1rem' }}>From Wearable to <br /> <span style={{ color: 'var(--color-electric-blue)' }}>Wellness Infrastructure.</span></h2>
                <p style={{ maxWidth: '700px', margin: '0 auto 4rem', color: 'var(--color-text-dim)' }}>
                    Neo Ring is building the world's largest decentralized health network.
                    A platform for AI-driven insights, remote care, and preventative medicine.
                </p>



                <div style={{ padding: '4rem 0', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                    <h1 style={{ fontSize: '5rem', marginBottom: '2rem', letterSpacing: '-0.05em' }}>Neo Ring.</h1>
                    <p style={{ fontSize: '1.5rem', marginBottom: '3rem' }}>The Ring That Connects Life.</p>


                </div>
            </div>

            <motion.footer
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                viewport={{ once: true }}
                style={{
                    marginTop: '6rem',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '3rem',
                    color: '#fff',
                    position: 'relative',
                    zIndex: 10
                }}
            >
                <div style={{
                    display: 'flex',
                    gap: '3rem',
                    flexWrap: 'wrap',
                    justifyContent: 'center',
                    alignItems: 'stretch',
                    width: '100%',
                    maxWidth: '1200px'
                }}>
                    {/* Colors Section */}
                    <motion.div
                        whileHover={{ scale: 1.05, backgroundColor: "rgba(255, 255, 255, 0.08)" }}
                        style={{
                            background: 'rgba(255, 255, 255, 0.03)',
                            backdropFilter: 'blur(10px)',
                            border: '1px solid rgba(255, 255, 255, 0.1)',
                            padding: '2rem 3rem',
                            borderRadius: '24px',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            gap: '1.5rem',
                            minWidth: '300px'
                        }}
                    >
                        <h3 style={{ fontSize: '1.2rem', color: 'rgba(255,255,255,0.6)', textTransform: 'uppercase', letterSpacing: '2px' }}>Available Colors</h3>
                        <div style={{ display: 'flex', gap: '2rem' }}>
                            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.8rem' }}>
                                <motion.div
                                    animate={{ boxShadow: ['0 0 0px rgba(0,0,0,0)', '0 0 20px rgba(255,255,255,0.2)', '0 0 0px rgba(0,0,0,0)'] }}
                                    transition={{ duration: 3, repeat: Infinity }}
                                    style={{ width: '40px', height: '40px', backgroundColor: '#000', border: '2px solid rgba(255,255,255,0.2)', borderRadius: '50%' }}
                                />
                                <span style={{ fontSize: '1.1rem', fontWeight: 500 }}>Black</span>
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.8rem' }}>
                                <motion.div
                                    style={{ width: '40px', height: '40px', background: 'linear-gradient(135deg, #E0E0E0 0%, #9E9E9E 100%)', border: '2px solid rgba(255,255,255,0.2)', borderRadius: '50%' }}
                                />
                                <span style={{ fontSize: '1.1rem', fontWeight: 500 }}>Aluminium</span>
                            </div>
                        </div>
                    </motion.div>

                    {/* Sizes Section */}
                    <motion.div
                        whileHover={{ scale: 1.05, backgroundColor: "rgba(255, 255, 255, 0.08)" }}
                        style={{
                            background: 'rgba(255, 255, 255, 0.03)',
                            backdropFilter: 'blur(10px)',
                            border: '1px solid rgba(255, 255, 255, 0.1)',
                            padding: '2rem 3rem',
                            borderRadius: '24px',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '1rem',
                            minWidth: '250px'
                        }}
                    >
                        <h3 style={{ fontSize: '1.2rem', color: 'rgba(255,255,255,0.6)', textTransform: 'uppercase', letterSpacing: '2px' }}>Sizes</h3>
                        <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem' }}>
                            <span style={{ fontSize: '3.5rem', fontWeight: '800', background: 'linear-gradient(to right, #fff, #888)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>7-12</span>
                        </div>
                        <span style={{ color: 'rgba(255,255,255,0.4)' }}>Standard Ring Sizes</span>
                    </motion.div>

                    {/* Battery Section */}
                    <motion.div
                        whileHover={{ scale: 1.05, backgroundColor: "rgba(255, 255, 255, 0.08)" }}
                        style={{
                            background: 'rgba(255, 255, 255, 0.03)',
                            backdropFilter: 'blur(10px)',
                            border: '1px solid rgba(255, 255, 255, 0.1)',
                            padding: '2rem 3rem',
                            borderRadius: '24px',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '1rem',
                            minWidth: '250px'
                        }}
                    >
                        <h3 style={{ fontSize: '1.2rem', color: 'rgba(255,255,255,0.6)', textTransform: 'uppercase', letterSpacing: '2px' }}>Battery Life</h3>
                        <motion.div
                            animate={{ opacity: [0.5, 1, 0.5] }}
                            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                            style={{ display: 'flex', alignItems: 'baseline', gap: '0.2rem' }}
                        >
                            <span style={{ fontSize: '3.5rem', fontWeight: '800', color: '#4CAF50' }}>120</span>
                            <span style={{ fontSize: '1.5rem', fontWeight: '600', color: '#4CAF50' }}>HRS</span>
                        </motion.div>
                        <span style={{ color: 'rgba(255,255,255,0.4)' }}>Single Charge</span>
                    </motion.div>
                </div>

                <p style={{ color: 'rgba(255,255,255,0.2)', fontSize: '0.9rem', marginTop: '2rem' }}>&copy; 2026 Neo Ring Inc. All rights reserved.</p>
            </motion.footer>
        </section>
    );
};

export default InvestorSection;
