import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { useEffect } from 'react';

const ImageModal = ({ isOpen, onClose, imageSrc, title }) => {

    // Lock body scroll when modal is open to prevent navbar glitch
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
            // Also hide navbar explicitly if possible via class, but scroll lock usually sufficient
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose}
                    style={{
                        position: 'fixed',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        background: 'rgba(0,0,0,0.95)',
                        backdropFilter: 'blur(15px)',
                        zIndex: 9999, // Ensure it's above everything including navbar
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: '2rem'
                    }}
                >
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.9, opacity: 0 }}
                        onClick={(e) => e.stopPropagation()}
                        style={{
                            maxWidth: '1000px', // Larger max width
                            width: '100%',
                            background: '#050505',
                            borderRadius: '24px',
                            overflow: 'hidden',
                            position: 'relative',
                            border: '1px solid rgba(255,255,255,0.1)',
                            boxShadow: '0 50px 100px -20px rgba(0,0,0,0.5)'
                        }}
                    >
                        <button
                            onClick={onClose}
                            style={{
                                position: 'absolute',
                                top: '20px',
                                right: '20px',
                                background: 'rgba(255, 255, 255, 0.1)',
                                border: 'none',
                                color: 'white',
                                borderRadius: '50%',
                                width: '44px',
                                height: '44px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                cursor: 'pointer',
                                zIndex: 100,
                                backdropFilter: 'blur(10px)',
                                transition: 'all 0.2s ease'
                            }}
                            onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.2)'}
                            onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
                        >
                            <X size={24} />
                        </button>

                        <div style={{ padding: '1.5rem 2rem', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                            <h3 style={{ margin: 0, fontSize: '1.5rem', fontWeight: 600 }}>{title}</h3>
                        </div>

                        <div style={{
                            padding: '2rem',
                            display: 'flex',
                            justifyContent: 'center',
                            alignItems: 'center',
                            background: '#000',
                            minHeight: '400px'
                        }}>
                            <img
                                src={imageSrc}
                                alt={title}
                                style={{ maxHeight: '75vh', maxWidth: '100%', objectFit: 'contain' }}
                            />
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default ImageModal;
