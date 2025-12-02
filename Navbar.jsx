import React from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, Book, Zap, Folder, Briefcase, Clock, Mail, User } from 'lucide-react';

const navItems = [
    { path: '/', icon: Home, label: 'Home' },
    { path: '/education', icon: Book, label: 'Education' },
    { path: '/skills', icon: Zap, label: 'Skills' },
    { path: '/projects', icon: Folder, label: 'Projects' },
    { path: '/experience', icon: Briefcase, label: 'Experience' },
    { path: '/timeline', icon: Clock, label: 'Timeline' },
    { path: '/contact', icon: Mail, label: 'Contact' },
    { path: '/about', icon: User, label: 'About' },
];

const Navbar = () => {
    return (
        <motion.nav
            initial={{ x: -100 }}
            animate={{ x: 0 }}
            className="fixed left-4 top-1/2 -translate-y-1/2 z-50 hidden md:flex flex-col gap-4 p-4 glass-panel"
        >
            {navItems.map((item) => (
                <NavLink
                    key={item.path}
                    to={item.path}
                    className={({ isActive }) =>
                        `p-3 rounded-xl transition-all duration-300 group relative ${isActive ? 'bg-neon-blue/20 text-neon-blue shadow-[0_0_15px_rgba(0,243,255,0.3)]' : 'text-gray-400 hover:text-white hover:bg-white/10'
                        }`
                    }
                >
                    <item.icon size={24} />

                    {/* Tooltip */}
                    <span className="absolute left-full ml-4 px-2 py-1 bg-black/80 border border-glass-200 rounded text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                        {item.label}
                    </span>
                </NavLink>
            ))}
        </motion.nav>
    );
};

export default Navbar;
