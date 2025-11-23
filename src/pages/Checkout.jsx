import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { db } from '../lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import Button from '../components/ui/Button';

const Checkout = () => {
    const { cartItems, cartTotal, clearCart } = useCart();
    const { currentUser } = useAuth();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({
        fullName: '',
        email: currentUser?.email || '',
        address: '',
        city: '',
        zipCode: '',
        phone: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            // Create Order Object
            const orderData = {
                userId: currentUser?.uid || 'guest',
                userEmail: formData.email,
                shippingDetails: formData,
                items: cartItems,
                totalAmount: cartTotal,
                status: 'Pending',
                createdAt: serverTimestamp()
            };

            // Save to Firestore
            await addDoc(collection(db, 'orders'), orderData);

            // Clear Cart
            clearCart();

            // Redirect to Success Page (or Home for now)
            alert('Order placed successfully!');
            navigate('/');
        } catch (error) {
            console.error("Error placing order: ", error);
            alert('Failed to place order. Please try again.');
        }
        setLoading(false);
    };

    if (cartItems.length === 0) {
        return <div className="text-center py-20">Your cart is empty.</div>;
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-serif font-bold text-secondary mb-8">Checkout</h1>

            <div className="flex flex-col lg:flex-row gap-12">
                {/* Shipping Form */}
                <div className="flex-1 bg-white p-8 rounded-xl shadow-sm border border-orange-50">
                    <h2 className="text-xl font-bold text-secondary mb-6">Shipping Details</h2>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                                <input
                                    type="text"
                                    name="fullName"
                                    required
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary"
                                    value={formData.fullName}
                                    onChange={handleChange}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                                <input
                                    type="email"
                                    name="email"
                                    required
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary"
                                    value={formData.email}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                            <input
                                type="text"
                                name="address"
                                required
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary"
                                value={formData.address}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
                                <input
                                    type="text"
                                    name="city"
                                    required
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary"
                                    value={formData.city}
                                    onChange={handleChange}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Zip Code</label>
                                <input
                                    type="text"
                                    name="zipCode"
                                    required
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary"
                                    value={formData.zipCode}
                                    onChange={handleChange}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                                <input
                                    type="tel"
                                    name="phone"
                                    required
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary"
                                    value={formData.phone}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>

                        <div className="pt-6">
                            <Button type="submit" className="w-full justify-center" disabled={loading}>
                                {loading ? 'Placing Order...' : `Place Order (₹${cartTotal})`}
                            </Button>
                        </div>
                    </form>
                </div>

                {/* Order Summary */}
                <div className="w-full lg:w-96 h-fit bg-gray-50 p-8 rounded-xl border border-gray-200">
                    <h2 className="text-xl font-bold text-secondary mb-6">Your Order</h2>
                    <div className="space-y-4 mb-6 max-h-96 overflow-y-auto">
                        {cartItems.map((item) => (
                            <div key={item.id} className="flex justify-between items-start">
                                <div>
                                    <p className="font-medium text-gray-800">{item.name}</p>
                                    <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                                </div>
                                <p className="font-medium text-gray-800">₹{item.price * item.quantity}</p>
                            </div>
                        ))}
                    </div>
                    <div className="border-t border-gray-200 pt-4 flex justify-between font-bold text-lg text-secondary">
                        <span>Total</span>
                        <span>₹{cartTotal}</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Checkout;
