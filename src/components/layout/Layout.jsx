import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, User, Menu, X, LogOut } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';

const Layout = ({ children }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const { cartCount } = useCart();
    const { currentUser, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            await logout();
            navigate('/login');
        } catch (error) {
            console.error("Failed to log out", error);
        }
    };

    return (
        <div className="min-h-screen flex flex-col font-sans text-gray-800 bg-background">
            {/* Navbar */}
            <nav className="bg-white shadow-sm sticky top-0 z-50">
                <div className="container mx-auto px-4 py-4 flex justify-between items-center">
                    {/* Logo */}
                    <Link to="/" className="text-2xl font-serif font-bold text-primary">
                        Kashmir Dry Fruits
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center gap-8 font-medium text-secondary">
                        <Link to="/" className="hover:text-primary transition-colors">Home</Link>
                        <Link to="/shop" className="hover:text-primary transition-colors">Shop</Link>
                        <Link to="/about" className="hover:text-primary transition-colors">Our Story</Link>
                    </div>

                    {/* Icons */}
                    <div className="flex items-center gap-6">
                        <Link to="/cart" className="relative text-secondary hover:text-primary transition-colors">
                            <ShoppingBag className="w-6 h-6" />
                            {cartCount > 0 && (
                                <span className="absolute -top-2 -right-2 bg-primary text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full">
                                    {cartCount}
                                </span>
                            )}
                        </Link>

                        {currentUser ? (
                            <div className="relative group">
                                <button className="text-secondary hover:text-primary transition-colors">
                                    <User className="w-6 h-6" />
                                </button>
                                <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 hidden group-hover:block border border-gray-100">
                                    <div className="px-4 py-2 text-sm text-gray-700 border-b border-gray-100">{currentUser.email}</div>
                                    <Link to="/admin" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">Dashboard</Link>
                                    <button onClick={handleLogout} className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-50 flex items-center gap-2">
                                        <LogOut className="w-4 h-4" /> Sign Out
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <Link to="/login" className="text-secondary hover:text-primary transition-colors">
                                <User className="w-6 h-6" />
                            </Link>
                        )}

                        {/* Mobile Menu Button */}
                        <button
                            className="md:hidden text-secondary"
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                        >
                            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                {isMenuOpen && (
                    <div className="md:hidden bg-white border-t border-gray-100 p-4 space-y-4 shadow-lg">
                        <Link to="/" className="block text-secondary font-medium hover:text-primary" onClick={() => setIsMenuOpen(false)}>Home</Link>
                        <Link to="/shop" className="block text-secondary font-medium hover:text-primary" onClick={() => setIsMenuOpen(false)}>Shop</Link>
                        <Link to="/about" className="block text-secondary font-medium hover:text-primary" onClick={() => setIsMenuOpen(false)}>Our Story</Link>
                        {currentUser ? (
                            <>
                                <Link to="/admin" className="block text-secondary font-medium hover:text-primary" onClick={() => setIsMenuOpen(false)}>Dashboard</Link>
                                <button onClick={() => { handleLogout(); setIsMenuOpen(false); }} className="block w-full text-left text-red-600 font-medium hover:text-red-700">Sign Out</button>
                            </>
                        ) : (
                            <Link to="/login" className="block text-secondary font-medium hover:text-primary" onClick={() => setIsMenuOpen(false)}>Login</Link>
                        )}
                    </div>
                )}
            </nav>

            {/* Main Content */}
            <main className="flex-grow">
                {children}
            </main>

            {/* Footer */}
            <footer className="bg-secondary text-white py-12">
                <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div>
                        <h3 className="text-xl font-serif font-bold mb-4 text-orange-100">Kashmir Dry Fruits</h3>
                        <p className="text-gray-300 text-sm leading-relaxed">
                            Bringing the authentic taste of Kashmiri saffron, walnuts, and almonds directly from the orchards to your home.
                        </p>
                    </div>
                    <div>
                        <h4 className="font-bold mb-4 text-orange-100">Quick Links</h4>
                        <ul className="space-y-2 text-gray-300 text-sm">
                            <li><Link to="/shop" className="hover:text-primary">Shop Collection</Link></li>
                            <li><Link to="/about" className="hover:text-primary">Our Story</Link></li>
                            <li><Link to="/contact" className="hover:text-primary">Contact Us</Link></li>
                            <li><Link to="/shipping" className="hover:text-primary">Shipping Policy</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-bold mb-4 text-orange-100">Contact</h4>
                        <ul className="space-y-2 text-gray-300 text-sm">
                            <li>Email: hello@kashmirdryfruits.com</li>
                            <li>Phone: +91 9906 123 456</li>
                            <li>Address: Lal Chowk, Srinagar, Kashmir</li>
                        </ul>
                    </div>
                </div>
                <div className="container mx-auto px-4 mt-8 pt-8 border-t border-white/10 text-center text-xs text-gray-400">
                    © 2024 Kashmir Dry Fruits. All rights reserved.
                </div>
            </footer>
        </div>
    );
};

export default Layout;

