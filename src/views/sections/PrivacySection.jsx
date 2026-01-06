import { Shield, Lock, Activity } from 'lucide-react';

const PrivacySection = () => {
    return (
        <section style={{ padding: '8rem 0', paddingBottom: '4rem', background: 'var(--color-black)' }}>
            <div className="container">
                <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    textAlign: 'center',
                    marginBottom: '4rem'
                }}>
                    <Shield size={64} color="var(--color-white)" style={{ marginBottom: '2rem' }} />
                    <h2 style={{ fontSize: '3rem', marginBottom: '1.5rem' }}>Your Data Is Sacred.</h2>
                    <p style={{ maxWidth: '600px', color: 'var(--color-text-dim)' }}>
                        We believe your health data belongs to you. Not advertisers. Not us. Only you.
                    </p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                    {[
                        { icon: Lock, title: 'End-to-End Encryption', desc: 'Your biometrics are encrypted on-device before they ever touch the cloud.' },
                        { icon: Activity, title: 'Medical-Grade Compliance', desc: 'Following Strict HIPAA & GDPR guidelines to ensure total compliance.' },
                        { icon: Shield, title: 'Zero Data Selling', desc: 'We will never sell, trade, or share your personal health insights.' }
                    ].map((item, i) => (
                        <div key={i} className="glass-panel" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
                            <item.icon size={32} color="var(--color-soft-cyan)" style={{ marginBottom: '1.5rem' }} />
                            <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>{item.title}</h3>
                            <p style={{ color: 'var(--color-text-dim)', fontSize: '0.9rem' }}>{item.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default PrivacySection;
