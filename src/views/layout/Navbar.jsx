import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
    const [hidden, setHidden] = useState(false);
    const { scrollY } = useScroll();

    useMotionValueEvent(scrollY, "change", (latest) => {
        const previous = scrollY.getPrevious();
        // Hide only when scrolling down significantly
        if (latest > previous && latest > 150) {
            setHidden(true);
        } else {
            setHidden(false);
        }
    });

    return (
        <motion.nav
            className="navbar"
            variants={{
                visible: { y: 0 },
                hidden: { y: "-100%" },
            }}
            animate={hidden ? "hidden" : "visible"}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                zIndex: 100,
                padding: '1.5rem 0',
            }}
        >
            <div className="glass-panel container" style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '1rem 2rem',
                marginTop: '1rem',
                borderRadius: '100px', // Pill shape
                maxWidth: '1200px'
            }}>
                <div className="logo" style={{ fontWeight: 700, fontSize: '1.25rem', letterSpacing: '-0.02em' }}>
                    Neo Ring
                </div>

                <div className="desktop-links" style={{ display: 'flex', gap: '2rem' }}>
                    <a href="#features" style={{ fontSize: '0.9rem', opacity: 0.8 }}>Features</a>
                </div>


            </div>
        </motion.nav>
    );
};

export default Navbar;
