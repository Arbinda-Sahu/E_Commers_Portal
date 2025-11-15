const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config({ path: './config.env' });

const User = require('./models/User');
const Category = require('./models/Category');
const Product = require('./models/Product');

const seedData = async () => {
    try {
        // Connect to MongoDB
        await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/ecommerce_portal');
        console.log('Connected to MongoDB');

        // Clear existing data
        await User.deleteMany({});
        await Category.deleteMany({});
        await Product.deleteMany({});
        console.log('Cleared existing data');

        // Create categories
        const categories = await Category.insertMany([
            { name: 'Electronics', description: 'Electronic devices and gadgets' },
            { name: 'Clothing', description: 'Fashion and apparel' },
            { name: 'Home & Garden', description: 'Home improvement and garden supplies' },
            { name: 'Sports', description: 'Sports and fitness equipment' },
            { name: 'Books', description: 'Books and educational materials' },
            { name: 'Beauty', description: 'Beauty and personal care products' }
        ]);
        console.log('Created categories');

        // Create users
        const hashedPassword = await bcrypt.hash('password123', 12);

        const users = await User.insertMany([
            {
                name: 'John Buyer',
                email: 'buyer@example.com',
                password: hashedPassword,
                role: 'buyer',
                phone: '+1234567890',
                address: {
                    street: '123 Main St',
                    city: 'New York',
                    state: 'NY',
                    zipCode: '10001',
                    country: 'USA'
                }
            },
            {
                name: 'Jane Seller',
                email: 'seller@example.com',
                password: hashedPassword,
                role: 'seller',
                phone: '+1234567891',
                address: {
                    street: '456 Oak Ave',
                    city: 'Los Angeles',
                    state: 'CA',
                    zipCode: '90210',
                    country: 'USA'
                }
            },
            {
                name: 'Admin User',
                email: 'admin@example.com',
                password: hashedPassword,
                role: 'admin',
                phone: '+1234567892'
            }
        ]);
        console.log('Created users');

        // Create products
        const products = await Product.insertMany([
            {
                name: 'iPhone 15 Pro',
                description: 'Latest iPhone with advanced camera system and A17 Pro chip',
                price: 999,
                originalPrice: 1099,
                category: categories[0]._id,
                seller: users[1]._id,
                images: [
                    { url: 'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=500', alt: 'iPhone 15 Pro' }
                ],
                stock: 50,
                sku: 'IPH15PRO-001',
                brand: 'Apple',
                weight: 187,
                features: ['A17 Pro chip', '48MP camera', 'Titanium design', 'USB-C'],
                tags: ['smartphone', 'apple', 'premium']
            },
            {
                name: 'Nike Air Max 270',
                description: 'Comfortable running shoes with Max Air cushioning',
                price: 150,
                originalPrice: 180,
                category: categories[3]._id,
                seller: users[1]._id,
                images: [
                    { url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500', alt: 'Nike Air Max 270' }
                ],
                stock: 25,
                sku: 'NIKE-AM270-001',
                brand: 'Nike',
                weight: 300,
                features: ['Max Air cushioning', 'Breathable mesh', 'Rubber outsole'],
                tags: ['shoes', 'nike', 'running', 'sports']
            },
            {
                name: 'Wireless Bluetooth Headphones',
                description: 'High-quality wireless headphones with noise cancellation',
                price: 199,
                category: categories[0]._id,
                seller: users[1]._id,
                images: [
                    { url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500', alt: 'Wireless Headphones' }
                ],
                stock: 30,
                sku: 'WH-BT-001',
                brand: 'TechSound',
                weight: 250,
                features: ['Noise cancellation', '30-hour battery', 'Quick charge', 'Bluetooth 5.0'],
                tags: ['headphones', 'wireless', 'bluetooth', 'audio']
            },
            {
                name: 'Cotton T-Shirt',
                description: 'Comfortable 100% cotton t-shirt in various colors',
                price: 25,
                category: categories[1]._id,
                seller: users[1]._id,
                images: [
                    { url: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500', alt: 'Cotton T-Shirt' }
                ],
                stock: 100,
                sku: 'TSHIRT-COTTON-001',
                brand: 'ComfortWear',
                weight: 150,
                features: ['100% cotton', 'Machine washable', 'Multiple colors'],
                tags: ['clothing', 't-shirt', 'cotton', 'casual']
            },
            {
                name: 'Garden Tool Set',
                description: 'Complete set of essential garden tools for home gardening',
                price: 89,
                originalPrice: 120,
                category: categories[2]._id,
                seller: users[1]._id,
                images: [
                    { url: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=500', alt: 'Garden Tool Set' }
                ],
                stock: 15,
                sku: 'GARDEN-TOOLS-001',
                brand: 'GreenThumb',
                weight: 2000,
                features: ['Stainless steel', 'Ergonomic handles', 'Storage case'],
                tags: ['garden', 'tools', 'outdoor', 'gardening']
            },
            {
                name: 'JavaScript Programming Book',
                description: 'Comprehensive guide to modern JavaScript development',
                price: 45,
                category: categories[4]._id,
                seller: users[1]._id,
                images: [
                    { url: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=500', alt: 'JavaScript Book' }
                ],
                stock: 40,
                sku: 'BOOK-JS-001',
                brand: 'TechBooks',
                weight: 800,
                features: ['Latest ES6+ features', 'Practical examples', 'Online resources'],
                tags: ['book', 'programming', 'javascript', 'education']
            }
        ]);
        console.log('Created products');

        console.log('Seed data created successfully!');
        console.log('\nTest accounts:');
        console.log('Buyer: buyer@example.com / password123');
        console.log('Seller: seller@example.com / password123');
        console.log('Admin: admin@example.com / password123');

    } catch (error) {
        console.error('Seed data error:', error);
    } finally {
        await mongoose.connection.close();
        console.log('Database connection closed');
    }
};

seedData();



