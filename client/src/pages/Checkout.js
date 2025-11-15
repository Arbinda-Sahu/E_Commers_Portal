import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { useQuery, useMutation, useQueryClient } from 'react-query';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';
import { ordersAPI } from '../services/api';
import { CreditCard, Truck, MapPin, Lock } from 'lucide-react';
import toast from 'react-hot-toast';

const Checkout = () => {
    const [paymentMethod, setPaymentMethod] = useState('credit_card');
    const { items, totalPrice, clearCart } = useCart();
    const { user } = useAuth();
    const navigate = useNavigate();
    const queryClient = useQueryClient();

    const {
        register,
        handleSubmit,
        formState: { errors },
        watch,
    } = useForm({
        defaultValues: {
            shippingName: user?.name || '',
            shippingStreet: user?.address?.street || '',
            shippingCity: user?.address?.city || '',
            shippingState: user?.address?.state || '',
            shippingZipCode: user?.address?.zipCode || '',
            shippingCountry: user?.address?.country || 'USA',
            shippingPhone: user?.phone || '',
            useBillingAddress: false,
        },
    });

    const useBillingAddress = watch('useBillingAddress');

    const createOrderMutation = useMutation(ordersAPI.createOrder, {
        onSuccess: (response) => {
            toast.success('Order placed successfully!');
            clearCart();
            queryClient.invalidateQueries('orders');
            navigate(`/orders/${response.data.order._id}`);
        },
        onError: (error) => {
            toast.error(error.response?.data?.message || 'Failed to place order');
        },
    });

    const formatPrice = (price) => {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
        }).format(price);
    };

    const calculateTotals = () => {
        const subtotal = totalPrice;
        const shipping = subtotal > 100 ? 0 : 10;
        const tax = subtotal * 0.1;
        const total = subtotal + shipping + tax;
        return { subtotal, shipping, tax, total };
    };

    const onSubmit = async (data) => {
        if (items.length === 0) {
            toast.error('Your cart is empty');
            return;
        }

        const { subtotal, shipping, tax, total } = calculateTotals();

        const orderData = {
            items: items.map(item => ({
                product: item.product._id,
                quantity: item.quantity,
            })),
            shippingAddress: {
                name: data.shippingName,
                street: data.shippingStreet,
                city: data.shippingCity,
                state: data.shippingState,
                zipCode: data.shippingZipCode,
                country: data.shippingCountry,
                phone: data.shippingPhone,
            },
            billingAddress: useBillingAddress ? {
                name: data.billingName,
                street: data.billingStreet,
                city: data.billingCity,
                state: data.billingState,
                zipCode: data.billingZipCode,
                country: data.billingCountry,
            } : undefined,
            paymentMethod: {
                type: paymentMethod,
            },
            notes: data.notes,
        };

        createOrderMutation.mutate(orderData);
    };

    const { subtotal, shipping, tax, total } = calculateTotals();

    if (items.length === 0) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">Your cart is empty</h2>
                    <p className="text-gray-600 mb-6">Add some items to your cart before checkout.</p>
                    <button
                        onClick={() => navigate('/products')}
                        className="btn btn-primary"
                    >
                        Continue Shopping
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <div className="container py-8">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Checkout</h1>
                    <p className="text-gray-600">Complete your order</p>
                </div>

                <form onSubmit={handleSubmit(onSubmit)}>
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Checkout Form */}
                        <div className="lg:col-span-2 space-y-8">
                            {/* Shipping Address */}
                            <div className="bg-white rounded-lg shadow-sm p-6">
                                <div className="flex items-center mb-6">
                                    <MapPin className="h-6 w-6 text-blue-600 mr-3" />
                                    <h2 className="text-xl font-semibold">Shipping Address</h2>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="md:col-span-2">
                                        <label className="form-label">Full Name</label>
                                        <input
                                            {...register('shippingName', { required: 'Name is required' })}
                                            className={`form-input ${errors.shippingName ? 'border-red-500' : ''}`}
                                        />
                                        {errors.shippingName && (
                                            <p className="form-error">{errors.shippingName.message}</p>
                                        )}
                                    </div>

                                    <div className="md:col-span-2">
                                        <label className="form-label">Street Address</label>
                                        <input
                                            {...register('shippingStreet', { required: 'Street address is required' })}
                                            className={`form-input ${errors.shippingStreet ? 'border-red-500' : ''}`}
                                        />
                                        {errors.shippingStreet && (
                                            <p className="form-error">{errors.shippingStreet.message}</p>
                                        )}
                                    </div>

                                    <div>
                                        <label className="form-label">City</label>
                                        <input
                                            {...register('shippingCity', { required: 'City is required' })}
                                            className={`form-input ${errors.shippingCity ? 'border-red-500' : ''}`}
                                        />
                                        {errors.shippingCity && (
                                            <p className="form-error">{errors.shippingCity.message}</p>
                                        )}
                                    </div>

                                    <div>
                                        <label className="form-label">State</label>
                                        <input
                                            {...register('shippingState', { required: 'State is required' })}
                                            className={`form-input ${errors.shippingState ? 'border-red-500' : ''}`}
                                        />
                                        {errors.shippingState && (
                                            <p className="form-error">{errors.shippingState.message}</p>
                                        )}
                                    </div>

                                    <div>
                                        <label className="form-label">ZIP Code</label>
                                        <input
                                            {...register('shippingZipCode', { required: 'ZIP code is required' })}
                                            className={`form-input ${errors.shippingZipCode ? 'border-red-500' : ''}`}
                                        />
                                        {errors.shippingZipCode && (
                                            <p className="form-error">{errors.shippingZipCode.message}</p>
                                        )}
                                    </div>

                                    <div>
                                        <label className="form-label">Country</label>
                                        <select
                                            {...register('shippingCountry', { required: 'Country is required' })}
                                            className={`form-input form-select ${errors.shippingCountry ? 'border-red-500' : ''}`}
                                        >
                                            <option value="USA">United States</option>
                                            <option value="Canada">Canada</option>
                                            <option value="UK">United Kingdom</option>
                                        </select>
                                        {errors.shippingCountry && (
                                            <p className="form-error">{errors.shippingCountry.message}</p>
                                        )}
                                    </div>

                                    <div className="md:col-span-2">
                                        <label className="form-label">Phone Number</label>
                                        <input
                                            {...register('shippingPhone')}
                                            type="tel"
                                            className="form-input"
                                        />
                                    </div>
                                </div>

                                <div className="mt-6">
                                    <label className="flex items-center">
                                        <input
                                            {...register('useBillingAddress')}
                                            type="checkbox"
                                            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                                        />
                                        <span className="ml-2 text-sm text-gray-900">
                                            Use different billing address
                                        </span>
                                    </label>
                                </div>

                                {/* Billing Address */}
                                {useBillingAddress && (
                                    <div className="mt-6 pt-6 border-t">
                                        <h3 className="text-lg font-medium mb-4">Billing Address</h3>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <div className="md:col-span-2">
                                                <label className="form-label">Full Name</label>
                                                <input
                                                    {...register('billingName', { required: useBillingAddress ? 'Billing name is required' : false })}
                                                    className={`form-input ${errors.billingName ? 'border-red-500' : ''}`}
                                                />
                                                {errors.billingName && (
                                                    <p className="form-error">{errors.billingName.message}</p>
                                                )}
                                            </div>

                                            <div className="md:col-span-2">
                                                <label className="form-label">Street Address</label>
                                                <input
                                                    {...register('billingStreet', { required: useBillingAddress ? 'Billing street is required' : false })}
                                                    className={`form-input ${errors.billingStreet ? 'border-red-500' : ''}`}
                                                />
                                                {errors.billingStreet && (
                                                    <p className="form-error">{errors.billingStreet.message}</p>
                                                )}
                                            </div>

                                            <div>
                                                <label className="form-label">City</label>
                                                <input
                                                    {...register('billingCity', { required: useBillingAddress ? 'Billing city is required' : false })}
                                                    className={`form-input ${errors.billingCity ? 'border-red-500' : ''}`}
                                                />
                                                {errors.billingCity && (
                                                    <p className="form-error">{errors.billingCity.message}</p>
                                                )}
                                            </div>

                                            <div>
                                                <label className="form-label">State</label>
                                                <input
                                                    {...register('billingState', { required: useBillingAddress ? 'Billing state is required' : false })}
                                                    className={`form-input ${errors.billingState ? 'border-red-500' : ''}`}
                                                />
                                                {errors.billingState && (
                                                    <p className="form-error">{errors.billingState.message}</p>
                                                )}
                                            </div>

                                            <div>
                                                <label className="form-label">ZIP Code</label>
                                                <input
                                                    {...register('billingZipCode', { required: useBillingAddress ? 'Billing ZIP code is required' : false })}
                                                    className={`form-input ${errors.billingZipCode ? 'border-red-500' : ''}`}
                                                />
                                                {errors.billingZipCode && (
                                                    <p className="form-error">{errors.billingZipCode.message}</p>
                                                )}
                                            </div>

                                            <div>
                                                <label className="form-label">Country</label>
                                                <select
                                                    {...register('billingCountry', { required: useBillingAddress ? 'Billing country is required' : false })}
                                                    className={`form-input form-select ${errors.billingCountry ? 'border-red-500' : ''}`}
                                                >
                                                    <option value="USA">United States</option>
                                                    <option value="Canada">Canada</option>
                                                    <option value="UK">United Kingdom</option>
                                                </select>
                                                {errors.billingCountry && (
                                                    <p className="form-error">{errors.billingCountry.message}</p>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Payment Method */}
                            <div className="bg-white rounded-lg shadow-sm p-6">
                                <div className="flex items-center mb-6">
                                    <CreditCard className="h-6 w-6 text-blue-600 mr-3" />
                                    <h2 className="text-xl font-semibold">Payment Method</h2>
                                </div>

                                <div className="space-y-4">
                                    {[
                                        { value: 'credit_card', label: 'Credit Card', icon: CreditCard },
                                        { value: 'debit_card', label: 'Debit Card', icon: CreditCard },
                                        { value: 'paypal', label: 'PayPal', icon: CreditCard },
                                        { value: 'cash_on_delivery', label: 'Cash on Delivery', icon: Truck },
                                    ].map((method) => (
                                        <label key={method.value} className="flex items-center p-4 border rounded-lg cursor-pointer hover:bg-gray-50">
                                            <input
                                                type="radio"
                                                name="paymentMethod"
                                                value={method.value}
                                                checked={paymentMethod === method.value}
                                                onChange={(e) => setPaymentMethod(e.target.value)}
                                                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                                            />
                                            <method.icon className="h-5 w-5 ml-3 text-gray-400" />
                                            <span className="ml-3 text-sm font-medium text-gray-900">
                                                {method.label}
                                            </span>
                                        </label>
                                    ))}
                                </div>

                                {paymentMethod === 'credit_card' && (
                                    <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                                        <div className="flex items-center">
                                            <Lock className="h-5 w-5 text-blue-600 mr-2" />
                                            <span className="text-sm text-blue-600">
                                                Your payment information is secure and encrypted
                                            </span>
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Order Notes */}
                            <div className="bg-white rounded-lg shadow-sm p-6">
                                <h2 className="text-xl font-semibold mb-4">Order Notes (Optional)</h2>
                                <textarea
                                    {...register('notes')}
                                    rows={4}
                                    className="form-input form-textarea"
                                    placeholder="Any special instructions for your order..."
                                />
                            </div>
                        </div>

                        {/* Order Summary */}
                        <div className="lg:col-span-1">
                            <div className="bg-white rounded-lg shadow-sm p-6 sticky top-8">
                                <h2 className="text-lg font-semibold mb-4">Order Summary</h2>

                                <div className="space-y-4 mb-6">
                                    {items.map((item) => (
                                        <div key={item.product._id} className="flex items-center space-x-3">
                                            <img
                                                src={item.product.images[0]?.url || '/placeholder-product.jpg'}
                                                alt={item.product.name}
                                                className="w-12 h-12 object-cover rounded"
                                            />
                                            <div className="flex-1 min-w-0">
                                                <p className="text-sm font-medium text-gray-900 truncate">
                                                    {item.product.name}
                                                </p>
                                                <p className="text-sm text-gray-500">
                                                    Qty: {item.quantity}
                                                </p>
                                            </div>
                                            <p className="text-sm font-medium text-gray-900">
                                                {formatPrice(item.product.price * item.quantity)}
                                            </p>
                                        </div>
                                    ))}
                                </div>

                                <div className="space-y-3 mb-6">
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">Subtotal</span>
                                        <span className="font-medium">{formatPrice(subtotal)}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">Shipping</span>
                                        <span className="font-medium">
                                            {shipping === 0 ? 'Free' : formatPrice(shipping)}
                                        </span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">Tax</span>
                                        <span className="font-medium">{formatPrice(tax)}</span>
                                    </div>
                                    <div className="border-t pt-3">
                                        <div className="flex justify-between">
                                            <span className="text-lg font-semibold">Total</span>
                                            <span className="text-lg font-semibold">{formatPrice(total)}</span>
                                        </div>
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    disabled={createOrderMutation.isLoading}
                                    className="btn btn-primary w-full"
                                >
                                    {createOrderMutation.isLoading ? (
                                        <>
                                            <div className="spinner"></div>
                                            Processing...
                                        </>
                                    ) : (
                                        'Place Order'
                                    )}
                                </button>

                                <p className="text-xs text-gray-500 mt-4 text-center">
                                    By placing this order, you agree to our Terms of Service and Privacy Policy.
                                </p>
                            </div>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Checkout;


