import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { BarChart3, ShoppingBag, Users, DollarSign } from 'lucide-react';
import { db } from '../../lib/firebase';
import { collection, getDocs, query, orderBy, limit } from 'firebase/firestore';

const Dashboard = () => {
    const [stats, setStats] = useState({
        totalSales: 0,
        totalOrders: 0,
        totalProducts: 6, // Hardcoded for now as products are static
        totalRevenue: 0
    });
    const [recentOrders, setRecentOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                // Fetch Orders
                const ordersRef = collection(db, 'orders');
                const q = query(ordersRef, orderBy('createdAt', 'desc'), limit(5));
                const querySnapshot = await getDocs(q);

                const orders = [];
                let revenue = 0;
                let count = 0;

                // To get total stats, we'd ideally use aggregation queries or a separate stats doc
                // For now, we'll just use the recent ones or fetch all (careful with large datasets)
                // Let's fetch all for simple stats since it's a demo
                const allOrdersSnapshot = await getDocs(collection(db, 'orders'));

                allOrdersSnapshot.forEach(doc => {
                    const data = doc.data();
                    revenue += data.totalAmount || 0;
                    count += 1;
                });

                querySnapshot.forEach((doc) => {
                    orders.push({ id: doc.id, ...doc.data() });
                });

                setStats(prev => ({
                    ...prev,
                    totalSales: count,
                    totalOrders: count,
                    totalRevenue: revenue
                }));
                setRecentOrders(orders);
            } catch (error) {
                console.error("Error fetching dashboard data:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchDashboardData();
    }, []);

    if (loading) {
        return <div className="p-8 text-center">Loading Dashboard...</div>;
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-serif font-bold text-secondary mb-8">Admin Dashboard</h1>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-orange-50">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-gray-500 text-sm font-bold uppercase">Total Revenue</h3>
                        <DollarSign className="w-5 h-5 text-primary" />
                    </div>
                    <p className="text-3xl font-bold text-secondary">₹{stats.totalRevenue.toLocaleString()}</p>
                    <p className="text-green-500 text-sm mt-2 font-medium">+12% from last month</p>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm border border-orange-50">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-gray-500 text-sm font-bold uppercase">Total Orders</h3>
                        <ShoppingBag className="w-5 h-5 text-primary" />
                    </div>
                    <p className="text-3xl font-bold text-secondary">{stats.totalOrders}</p>
                    <p className="text-green-500 text-sm mt-2 font-medium">+5 new today</p>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm border border-orange-50">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-gray-500 text-sm font-bold uppercase">Products</h3>
                        <BarChart3 className="w-5 h-5 text-primary" />
                    </div>
                    <p className="text-3xl font-bold text-secondary">{stats.totalProducts}</p>
                    <p className="text-gray-400 text-sm mt-2">In Inventory</p>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm border border-orange-50">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-gray-500 text-sm font-bold uppercase">Customers</h3>
                        <Users className="w-5 h-5 text-primary" />
                    </div>
                    <p className="text-3xl font-bold text-secondary">150</p> {/* Mock for now */}
                    <p className="text-green-500 text-sm mt-2 font-medium">+18 new this week</p>
                </div>
            </div>

            {/* Recent Orders */}
            <div className="bg-white rounded-xl shadow-sm border border-orange-50 overflow-hidden">
                <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                    <h2 className="text-xl font-bold text-secondary">Recent Orders</h2>
                    <Link to="/admin/orders" className="text-primary text-sm font-bold hover:underline">View All</Link>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-gray-50 text-gray-500 text-sm uppercase">
                            <tr>
                                <th className="px-6 py-4 font-medium">Order ID</th>
                                <th className="px-6 py-4 font-medium">Customer</th>
                                <th className="px-6 py-4 font-medium">Date</th>
                                <th className="px-6 py-4 font-medium">Amount</th>
                                <th className="px-6 py-4 font-medium">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {recentOrders.map((order) => (
                                <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                                    <td className="px-6 py-4 text-sm font-medium text-secondary">#{order.id.slice(0, 8)}</td>
                                    <td className="px-6 py-4 text-sm text-gray-600">{order.userEmail}</td>
                                    <td className="px-6 py-4 text-sm text-gray-600">
                                        {order.createdAt?.toDate().toLocaleDateString() || 'Just now'}
                                    </td>
                                    <td className="px-6 py-4 text-sm font-bold text-secondary">₹{order.totalAmount}</td>
                                    <td className="px-6 py-4">
                                        <span className="px-3 py-1 rounded-full text-xs font-bold bg-yellow-100 text-yellow-700">
                                            {order.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                            {recentOrders.length === 0 && (
                                <tr>
                                    <td colSpan="5" className="px-6 py-8 text-center text-gray-500">No orders found.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
