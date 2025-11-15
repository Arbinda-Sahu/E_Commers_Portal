import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useQuery } from 'react-query';
import { usersAPI } from '../services/api';
import { Package, ShoppingBag, DollarSign, TrendingUp, Eye, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
    const { user } = useAuth();

    const { data: dashboardData, isLoading } = useQuery(
        'dashboard',
        usersAPI.getDashboard,
        {
            select: (response) => response.data,
        }
    );

    if (isLoading) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="spinner"></div>
            </div>
        );
    }

    const formatPrice = (price) => {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
        }).format(price);
    };

    const formatDate = (date) => {
        return new Date(date).toLocaleDateString();
    };

    return (
        <div className="min-h-screen bg-gray-50">
            <div className="container py-8">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">
                        Welcome back, {user?.name}!
                    </h1>
                    <p className="text-gray-600">
                        Here's an overview of your {user?.role} account.
                    </p>
                </div>

                {user?.role === 'buyer' && (
                    <div className="space-y-8">
                        {/* Stats Cards */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="bg-white rounded-lg shadow-sm p-6">
                                <div className="flex items-center">
                                    <div className="p-3 bg-blue-100 rounded-lg">
                                        <ShoppingBag className="h-6 w-6 text-blue-600" />
                                    </div>
                                    <div className="ml-4">
                                        <p className="text-sm font-medium text-gray-600">Total Orders</p>
                                        <p className="text-2xl font-bold text-gray-900">
                                            {dashboardData?.totalOrders || 0}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white rounded-lg shadow-sm p-6">
                                <div className="flex items-center">
                                    <div className="p-3 bg-green-100 rounded-lg">
                                        <DollarSign className="h-6 w-6 text-green-600" />
                                    </div>
                                    <div className="ml-4">
                                        <p className="text-sm font-medium text-gray-600">Total Spent</p>
                                        <p className="text-2xl font-bold text-gray-900">
                                            {formatPrice(dashboardData?.totalSpent || 0)}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white rounded-lg shadow-sm p-6">
                                <div className="flex items-center">
                                    <div className="p-3 bg-purple-100 rounded-lg">
                                        <TrendingUp className="h-6 w-6 text-purple-600" />
                                    </div>
                                    <div className="ml-4">
                                        <p className="text-sm font-medium text-gray-600">Member Since</p>
                                        <p className="text-2xl font-bold text-gray-900">
                                            {formatDate(user?.createdAt)}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Recent Orders */}
                        <div className="bg-white rounded-lg shadow-sm">
                            <div className="p-6 border-b">
                                <div className="flex items-center justify-between">
                                    <h2 className="text-lg font-semibold">Recent Orders</h2>
                                    <Link to="/orders" className="text-blue-600 hover:text-blue-700">
                                        View All
                                    </Link>
                                </div>
                            </div>
                            <div className="p-6">
                                {dashboardData?.recentOrders && dashboardData.recentOrders.length > 0 ? (
                                    <div className="space-y-4">
                                        {dashboardData.recentOrders.map((order) => (
                                            <div key={order._id} className="flex items-center justify-between p-4 border rounded-lg">
                                                <div className="flex items-center space-x-4">
                                                    <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                                                        <Package className="h-6 w-6 text-gray-600" />
                                                    </div>
                                                    <div>
                                                        <p className="font-medium text-gray-900">Order #{order.orderNumber}</p>
                                                        <p className="text-sm text-gray-500">
                                                            {order.items.length} items • {formatDate(order.createdAt)}
                                                        </p>
                                                    </div>
                                                </div>
                                                <div className="text-right">
                                                    <p className="font-medium text-gray-900">{formatPrice(order.total)}</p>
                                                    <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${order.status === 'delivered' ? 'bg-green-100 text-green-800' :
                                                        order.status === 'shipped' ? 'bg-blue-100 text-blue-800' :
                                                            order.status === 'processing' ? 'bg-yellow-100 text-yellow-800' :
                                                                'bg-gray-100 text-gray-800'
                                                        }`}>
                                                        {order.status}
                                                    </span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="text-center py-8">
                                        <Package className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                                        <p className="text-gray-500">No orders yet</p>
                                        <Link to="/products" className="btn btn-primary mt-4">
                                            Start Shopping
                                        </Link>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                )}

                {user?.role === 'seller' && (
                    <div className="space-y-8">
                        {/* Stats Cards */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            <div className="bg-white rounded-lg shadow-sm p-6">
                                <div className="flex items-center">
                                    <div className="p-3 bg-blue-100 rounded-lg">
                                        <Package className="h-6 w-6 text-blue-600" />
                                    </div>
                                    <div className="ml-4">
                                        <p className="text-sm font-medium text-gray-600">Total Products</p>
                                        <p className="text-2xl font-bold text-gray-900">
                                            {dashboardData?.totalProducts || 0}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white rounded-lg shadow-sm p-6">
                                <div className="flex items-center">
                                    <div className="p-3 bg-green-100 rounded-lg">
                                        <Eye className="h-6 w-6 text-green-600" />
                                    </div>
                                    <div className="ml-4">
                                        <p className="text-sm font-medium text-gray-600">Active Products</p>
                                        <p className="text-2xl font-bold text-gray-900">
                                            {dashboardData?.activeProducts || 0}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white rounded-lg shadow-sm p-6">
                                <div className="flex items-center">
                                    <div className="p-3 bg-purple-100 rounded-lg">
                                        <ShoppingBag className="h-6 w-6 text-purple-600" />
                                    </div>
                                    <div className="ml-4">
                                        <p className="text-sm font-medium text-gray-600">Total Orders</p>
                                        <p className="text-2xl font-bold text-gray-900">
                                            {dashboardData?.totalOrders || 0}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white rounded-lg shadow-sm p-6">
                                <div className="flex items-center">
                                    <div className="p-3 bg-yellow-100 rounded-lg">
                                        <DollarSign className="h-6 w-6 text-yellow-600" />
                                    </div>
                                    <div className="ml-4">
                                        <p className="text-sm font-medium text-gray-600">Total Sales</p>
                                        <p className="text-2xl font-bold text-gray-900">
                                            {formatPrice(dashboardData?.totalSales || 0)}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Quick Actions */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="bg-white rounded-lg shadow-sm p-6">
                                <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
                                <div className="space-y-3">
                                    <Link to="/seller/products" className="btn btn-primary w-full">
                                        <Package className="h-5 w-5" />
                                        Manage Products
                                    </Link>
                                    <Link to="/seller/orders" className="btn btn-outline w-full">
                                        <ShoppingBag className="h-5 w-5" />
                                        View Orders
                                    </Link>
                                </div>
                            </div>

                            <div className="bg-white rounded-lg shadow-sm p-6">
                                <h3 className="text-lg font-semibold mb-4">Low Stock Alert</h3>
                                {dashboardData?.lowStockProducts && dashboardData.lowStockProducts.length > 0 ? (
                                    <div className="space-y-2">
                                        {dashboardData.lowStockProducts.slice(0, 3).map((product) => (
                                            <div key={product._id} className="flex items-center justify-between p-2 bg-orange-50 rounded">
                                                <span className="text-sm font-medium">{product.name}</span>
                                                <span className="text-sm text-orange-600 font-medium">
                                                    {product.stock} left
                                                </span>
                                            </div>
                                        ))}
                                        {dashboardData.lowStockProducts.length > 3 && (
                                            <p className="text-sm text-gray-500">
                                                +{dashboardData.lowStockProducts.length - 3} more products
                                            </p>
                                        )}
                                    </div>
                                ) : (
                                    <p className="text-gray-500">All products are well stocked!</p>
                                )}
                            </div>
                        </div>

                        {/* Recent Orders */}
                        <div className="bg-white rounded-lg shadow-sm">
                            <div className="p-6 border-b">
                                <div className="flex items-center justify-between">
                                    <h2 className="text-lg font-semibold">Recent Orders</h2>
                                    <Link to="/seller/orders" className="text-blue-600 hover:text-blue-700">
                                        View All
                                    </Link>
                                </div>
                            </div>
                            <div className="p-6">
                                {dashboardData?.recentOrders && dashboardData.recentOrders.length > 0 ? (
                                    <div className="space-y-4">
                                        {dashboardData.recentOrders.map((order) => (
                                            <div key={order._id} className="flex items-center justify-between p-4 border rounded-lg">
                                                <div className="flex items-center space-x-4">
                                                    <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                                                        <ShoppingBag className="h-6 w-6 text-gray-600" />
                                                    </div>
                                                    <div>
                                                        <p className="font-medium text-gray-900">Order #{order.orderNumber}</p>
                                                        <p className="text-sm text-gray-500">
                                                            {order.customer?.name} • {formatDate(order.createdAt)}
                                                        </p>
                                                    </div>
                                                </div>
                                                <div className="text-right">
                                                    <p className="font-medium text-gray-900">{formatPrice(order.total)}</p>
                                                    <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${order.status === 'delivered' ? 'bg-green-100 text-green-800' :
                                                        order.status === 'shipped' ? 'bg-blue-100 text-blue-800' :
                                                            order.status === 'processing' ? 'bg-yellow-100 text-yellow-800' :
                                                                'bg-gray-100 text-gray-800'
                                                        }`}>
                                                        {order.status}
                                                    </span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="text-center py-8">
                                        <ShoppingBag className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                                        <p className="text-gray-500">No orders yet</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                )}

                {user?.role === 'admin' && (
                    <div className="space-y-8">
                        {/* Admin Stats */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
                            <div className="bg-white rounded-lg shadow-sm p-6">
                                <div className="flex items-center">
                                    <div className="p-3 bg-blue-100 rounded-lg">
                                        <Package className="h-6 w-6 text-blue-600" />
                                    </div>
                                    <div className="ml-4">
                                        <p className="text-sm font-medium text-gray-600">Total Products</p>
                                        <p className="text-2xl font-bold text-gray-900">
                                            {dashboardData?.totalProducts || 0}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white rounded-lg shadow-sm p-6">
                                <div className="flex items-center">
                                    <div className="p-3 bg-green-100 rounded-lg">
                                        <ShoppingBag className="h-6 w-6 text-green-600" />
                                    </div>
                                    <div className="ml-4">
                                        <p className="text-sm font-medium text-gray-600">Total Orders</p>
                                        <p className="text-2xl font-bold text-gray-900">
                                            {dashboardData?.totalOrders || 0}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white rounded-lg shadow-sm p-6">
                                <div className="flex items-center">
                                    <div className="p-3 bg-purple-100 rounded-lg">
                                        <DollarSign className="h-6 w-6 text-purple-600" />
                                    </div>
                                    <div className="ml-4">
                                        <p className="text-sm font-medium text-gray-600">Total Revenue</p>
                                        <p className="text-2xl font-bold text-gray-900">
                                            {formatPrice(dashboardData?.totalRevenue || 0)}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white rounded-lg shadow-sm p-6">
                                <div className="flex items-center">
                                    <div className="p-3 bg-yellow-100 rounded-lg">
                                        <TrendingUp className="h-6 w-6 text-yellow-600" />
                                    </div>
                                    <div className="ml-4">
                                        <p className="text-sm font-medium text-gray-600">Total Sellers</p>
                                        <p className="text-2xl font-bold text-gray-900">
                                            {dashboardData?.totalSellers || 0}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white rounded-lg shadow-sm p-6">
                                <div className="flex items-center">
                                    <div className="p-3 bg-red-100 rounded-lg">
                                        <Eye className="h-6 w-6 text-red-600" />
                                    </div>
                                    <div className="ml-4">
                                        <p className="text-sm font-medium text-gray-600">Total Buyers</p>
                                        <p className="text-2xl font-bold text-gray-900">
                                            {dashboardData?.totalBuyers || 0}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Recent Orders */}
                        <div className="bg-white rounded-lg shadow-sm">
                            <div className="p-6 border-b">
                                <h2 className="text-lg font-semibold">Recent Orders</h2>
                            </div>
                            <div className="p-6">
                                {dashboardData?.recentOrders && dashboardData.recentOrders.length > 0 ? (
                                    <div className="space-y-4">
                                        {dashboardData.recentOrders.map((order) => (
                                            <div key={order._id} className="flex items-center justify-between p-4 border rounded-lg">
                                                <div className="flex items-center space-x-4">
                                                    <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                                                        <ShoppingBag className="h-6 w-6 text-gray-600" />
                                                    </div>
                                                    <div>
                                                        <p className="font-medium text-gray-900">Order #{order.orderNumber}</p>
                                                        <p className="text-sm text-gray-500">
                                                            {order.customer?.name} • {formatDate(order.createdAt)}
                                                        </p>
                                                    </div>
                                                </div>
                                                <div className="text-right">
                                                    <p className="font-medium text-gray-900">{formatPrice(order.total)}</p>
                                                    <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${order.status === 'delivered' ? 'bg-green-100 text-green-800' :
                                                        order.status === 'shipped' ? 'bg-blue-100 text-blue-800' :
                                                            order.status === 'processing' ? 'bg-yellow-100 text-yellow-800' :
                                                                'bg-gray-100 text-gray-800'
                                                        }`}>
                                                        {order.status}
                                                    </span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="text-center py-8">
                                        <ShoppingBag className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                                        <p className="text-gray-500">No orders yet</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Dashboard;


