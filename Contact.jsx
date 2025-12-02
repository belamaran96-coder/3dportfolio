import React, { useState } from 'react';
import PageLayout from '../components/PageLayout';
import { Float, Sphere, MeshDistortMaterial } from '@react-three/drei';
import { useGlobal } from '../context/GlobalContext';

const ContactScene = () => {
    return (
        <group>
            {/* Observatory / Planet */}
            <Float speed={1} rotationIntensity={0.1} floatIntensity={0.1}>
                <Sphere args={[2, 64, 64]} position={[2, 0, -2]}>
                    <MeshDistortMaterial
                        color="#bc13fe"
                        envMapIntensity={1}
                        clearcoat={1}
                        clearcoatRoughness={0}
                        metalness={0.9}
                        distort={0.3}
                        speed={2}
                    />
                </Sphere>
            </Float>

            {/* Stars or satellites */}
            <Sphere args={[0.2]} position={[-2, 2, -1]}>
                <meshStandardMaterial color="#00f3ff" emissive="#00f3ff" emissiveIntensity={2} />
            </Sphere>
        </group>
    );
};

const Contact = () => {
    const { speak } = useGlobal();
    const [form, setForm] = useState({ name: '', email: '', message: '' });
    const [status, setStatus] = useState('idle');

    const handleSubmit = (e) => {
        e.preventDefault();
        setStatus('sending');
        // Simulate send
        setTimeout(() => {
            setStatus('sent');
            speak("Message sent successfully. I will notify the human.");
        }, 1500);
    };

    return (
        <PageLayout
            overlay={
                <div className="max-w-md w-full glass-panel p-8">
                    <h2 className="text-3xl font-bold text-white mb-6">Contact Me</h2>

                    {status === 'sent' ? (
                        <div className="text-center py-12">
                            <div className="text-neon-blue text-5xl mb-4">✓</div>
                            <p className="text-white">Message transmitted.</p>
                            <button onClick={() => setStatus('idle')} className="mt-4 text-sm text-gray-400 hover:text-white">Send another</button>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm text-gray-400 mb-1">Name</label>
                                <input
                                    type="text"
                                    required
                                    className="w-full bg-black/50 border border-glass-300 rounded p-2 text-white focus:border-neon-blue outline-none"
                                    value={form.name}
                                    onChange={e => setForm({ ...form, name: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="block text-sm text-gray-400 mb-1">Email</label>
                                <input
                                    type="email"
                                    required
                                    className="w-full bg-black/50 border border-glass-300 rounded p-2 text-white focus:border-neon-blue outline-none"
                                    value={form.email}
                                    onChange={e => setForm({ ...form, email: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="block text-sm text-gray-400 mb-1">Message</label>
                                <textarea
                                    rows="4"
                                    required
                                    className="w-full bg-black/50 border border-glass-300 rounded p-2 text-white focus:border-neon-blue outline-none"
                                    value={form.message}
                                    onChange={e => setForm({ ...form, message: e.target.value })}
                                />
                            </div>
                            <button
                                type="submit"
                                disabled={status === 'sending'}
                                className="w-full py-3 bg-neon-blue text-black font-bold rounded hover:bg-white transition-colors disabled:opacity-50"
                            >
                                {status === 'sending' ? 'Transmitting...' : 'Send Message'}
                            </button>
                        </form>
                    )}
                </div>
            }
        >
            <ContactScene />
        </PageLayout>
    );
};

export default Contact;
