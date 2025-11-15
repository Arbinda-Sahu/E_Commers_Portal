import React, { useState } from 'react';
import { useQuery } from 'react-query';
import { ordersAPI } from '../services/api';
import { Package, Eye, X, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';

const Orders = () => {
    const [statusFilter, setStatusFilter] = useState('');

    const { data: ordersData, isLoading } = useQuery(
        ['orders', { status: statusFilter }],
        () => ordersAPI.getOrders({ status: statusFilter }),
        {
            select: (response) => response.data,
        }
    );

    const formatPrice = (price) => {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
        }).format(price);
    };

    const formatDate = (date) => {
        return new Date(date).toLocaleDateString();
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'delivered':
                return 'bg-green-100 text-green-800';
            case 'shipped':
                return 'bg-blue-100 text-blue-800';
            case 'processing':
                return 'bg-yellow-100 text-yellow-800';
            case 'confirmed':
                return 'bg-purple-100 text-purple-800';
            case 'cancelled':
                return 'bg-red-100 text-red-800';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    };

    if (isLoading) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="spinner"></div>
            </div>
        );
    }

    const orders = ordersData?.orders || [];

    return (
        <div className="min-h-screen bg-gray-50">
            <div className="container py-8">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">My Orders</h1>
                    <p className="text-gray-600">Track and manage your orders</p>
                </div>

                {/* Filter */}
                <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
                    <div className="flex items-center space-x-4">
                        <label className="text-sm font-medium text-gray-700">Filter by status:</label>
                        <select
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                            className="form-input form-select w-48"
                        >
                            <option value="">All Orders</option>
                            <option value="pending">Pending</option>
                            <option value="confirmed">Confirmed</option>
                            <option value="processing">Processing</option>
                            <option value="shipped">Shipped</option>
                            <option value="delivered">Delivered</option>
                            <option value="cancelled">Cancelled</option>
                        </select>
                    </div>
                </div>

                {/* Orders List */}
                {orders.length > 0 ? (
                    <div className="space-y-6">
                        {orders.map((order) => (
                            <div key={order._id} className="bg-white rounded-lg shadow-sm">
                                <div className="p-6 border-b">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <h3 className="text-lg font-semibold text-gray-900">
                                                Order #{order.orderNumber}
                                            </h3>
                                            <p className="text-sm text-gray-500">
                                                Placed on {formatDate(order.createdAt)}
                                            </p>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-lg font-semibold text-gray-900">
                                                {formatPrice(order.total)}
                                            </p>
                                            <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(order.status)}`}>
                                                {order.status}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                <div className="p-6">
                                    <div className="space-y-4">
                                        {order.items.map((item, index) => (
                                            <div key={index} className="flex items-center space-x-4">
                                                <img
                                                    src={item.product?.images[0]?.url || '/placeholder-product.jpg'}
                                                    alt={item.product?.name}
                                                    className="w-16 h-16 object-cover rounded-lg"
                                                />
                                                <div className="flex-1">
                                                    <h4 className="font-medium text-gray-900">{item.product?.name}</h4>
                                                    <p className="text-sm text-gray-500">
                                                        Quantity: {item.quantity} • {formatPrice(item.price)} each
                                                    </p>
                                                    <p className="text-sm text-gray-500">
                                                        Sold by: {item.seller?.name}
                                                    </p>
                                                </div>
                                                <div className="text-right">
                                                    <p className="font-medium text-gray-900">
                                                        {formatPrice(item.price * item.quantity)}
                                                    </p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="mt-6 pt-6 border-t">
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center space-x-4">
                                                <Link
                                                    to={`/orders/${order._id}`}
                                                    className="btn btn-outline btn-sm"
                                                >
                                                    <Eye className="h-4 w-4" />
                                                    View Details
                                                </Link>
                                                {order.status === 'pending' && (
                                                    <button className="btn btn-outline btn-sm text-red-600 border-red-600 hover:bg-red-50">
                                                        <X className="h-4 w-4" />
                                                        Cancel Order
                                                    </button>
                                                )}
                                            </div>
                                            <div className="text-sm text-gray-500">
                                                {order.trackingNumber && (
                                                    <p>Tracking: {order.trackingNumber}</p>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-12">
                        <Package className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                        <h2 className="text-2xl font-bold text-gray-900 mb-2">No orders found</h2>
                        <p className="text-gray-600 mb-6">
                            {statusFilter ? 'No orders match your filter criteria.' : "You haven't placed any orders yet."}
                        </p>
                        <Link to="/products" className="btn btn-primary">
                            Start Shopping
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Orders;


