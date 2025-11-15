# E-Commerce Portal

A feature-rich, interactive e-commerce portal built with React, Express.js, and MongoDB. This platform supports both buyers and sellers with comprehensive functionality for product management, order processing, and user authentication.

## Features

### 🛍️ For Buyers
- **Product Browsing**: Browse products with advanced filtering and search
- **Shopping Cart**: Add/remove items, quantity management
- **Order Management**: Place orders, track status, view order history
- **User Reviews**: Rate and review products
- **Secure Checkout**: Multiple payment methods support

### 🏪 For Sellers
- **Product Management**: Create, edit, delete product listings
- **Order Management**: Process orders, update status, track sales
- **Dashboard**: Analytics and insights for business performance
- **Inventory Management**: Stock tracking and low-stock alerts

### 👨‍💼 For Admins
- **User Management**: Manage users, sellers, and permissions
- **Platform Analytics**: Overall platform statistics and revenue tracking
- **Content Moderation**: Manage products and orders across the platform

## Tech Stack

### Frontend
- **React 18** - Modern UI library
- **React Router** - Client-side routing
- **React Query** - Data fetching and caching
- **React Hook Form** - Form management
- **Lucide React** - Icon library
- **Tailwind CSS** - Utility-first CSS framework

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **JWT** - Authentication
- **Bcrypt** - Password hashing
- **Multer** - File upload handling

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (v4.4 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ecommerce-portal
   ```

2. **Install dependencies**
   ```bash
   # Install root dependencies
   npm install
   
   # Install server dependencies
   npm run install-server
   
   # Install client dependencies
   npm run install-client
   ```

3. **Set up environment variables**
   
   Create a `server/config.env` file:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/ecommerce_portal
   JWT_SECRET=your_super_secret_jwt_key_here_change_in_production
   NODE_ENV=development
   ```

4. **Start MongoDB**
   ```bash
   # Make sure MongoDB is running on your system
   mongod
   ```

5. **Seed the database (optional)**
   ```bash
   cd server
   node seed.js
   ```

6. **Run the application**
   ```bash
   # Start both frontend and backend
   npm run dev
   
   # Or start them separately:
   # Backend only
   npm run server
   
   # Frontend only
   npm run client
   ```

7. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

## Demo Accounts

The seed script creates demo accounts for testing:

- **Buyer Account**: `buyer@example.com` / `password123`
- **Seller Account**: `seller@example.com` / `password123`
- **Admin Account**: `admin@example.com` / `password123`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/profile` - Update user profile
- `PUT /api/auth/change-password` - Change password

### Products
- `GET /api/products` - Get all products (with filtering)
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (seller only)
- `PUT /api/products/:id` - Update product (seller only)
- `DELETE /api/products/:id` - Delete product (seller only)
- `POST /api/products/:id/reviews` - Add product review
- `GET /api/products/categories/list` - Get categories

### Orders
- `POST /api/orders` - Create order (buyer only)
- `GET /api/orders` - Get user orders
- `GET /api/orders/seller` - Get seller orders
- `GET /api/orders/:id` - Get single order
- `PUT /api/orders/:id/status` - Update order status (seller only)
- `PUT /api/orders/:id/cancel` - Cancel order (buyer only)

### Users
- `GET /api/users/sellers` - Get all sellers
- `GET /api/users/sellers/:id` - Get seller profile
- `GET /api/users/dashboard` - Get dashboard data
- `GET /api/users/profile/:id` - Get user profile
- `PUT /api/users/:id/status` - Update user status (admin only)

## Project Structure

```
ecommerce-portal/
├── client/                 # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── contexts/       # React contexts
│   │   ├── pages/          # Page components
│   │   ├── services/       # API services
│   │   └── App.js
│   └── package.json
├── server/                 # Express backend
│   ├── models/             # MongoDB models
│   ├── routes/             # API routes
│   ├── middleware/         # Custom middleware
│   ├── index.js            # Server entry point
│   ├── seed.js             # Database seeder
│   └── package.json
├── package.json            # Root package.json
└── README.md
```

## Key Features Implementation

### Authentication & Authorization
- JWT-based authentication
- Role-based access control (buyer, seller, admin)
- Protected routes and API endpoints
- Password hashing with bcrypt

### Product Management
- CRUD operations for products
- Image upload support
- Category management
- Stock tracking
- Product reviews and ratings

### Shopping Cart
- Local storage persistence
- Real-time cart updates
- Quantity management
- Stock validation

### Order Processing
- Multi-step checkout process
- Order status tracking
- Email notifications (ready for implementation)
- Payment integration (ready for implementation)

### Responsive Design
- Mobile-first approach
- Modern UI/UX design
- Accessibility considerations
- Cross-browser compatibility

## Security Features

- Password hashing with bcrypt
- JWT token authentication
- Input validation and sanitization
- CORS configuration
- Rate limiting
- Helmet.js security headers

## Performance Optimizations

- React Query for efficient data fetching
- Image optimization
- Lazy loading components
- Database indexing
- API response caching

## Future Enhancements

- [ ] Payment gateway integration (Stripe, PayPal)
- [ ] Email notifications
- [ ] Real-time chat support
- [ ] Advanced analytics dashboard
- [ ] Mobile app (React Native)
- [ ] Multi-language support
- [ ] Advanced search with Elasticsearch
- [ ] Recommendation engine
- [ ] Social media integration
- [ ] Advanced reporting

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Support

For support, email support@ecommerce-portal.com or create an issue in the repository.

---

Built with ❤️ using React, Express.js, and MongoDB



