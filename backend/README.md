# E-commerce Backend API

A complete Node.js/Express backend for an e-commerce website with admin functionality.

## Features

- 🔐 **Authentication System**
  - User registration and login
  - JWT-based authentication
  - Admin role management
  - Password hashing with bcrypt

- 👑 **Admin Panel**
  - Special admin login route (`/admin`)
  - Dashboard with statistics
  - Category management (CRUD)
  - Product management (CRUD)
  - User management
  - File upload for images

- 🏪 **E-commerce Features**
  - Product catalog with categories
  - Image upload and management
  - Product search and filtering
  - Featured products
  - Sale/discount system
  - Stock management

- 🚀 **Technical Features**
  - RESTful API design
  - MongoDB with Mongoose
  - File upload with Multer
  - Input validation
  - Error handling
  - CORS enabled
  - Environment configuration

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

## Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment variables:**
   - Copy `.env` file and update MongoDB connection string if needed
   - Default admin credentials:
     - Email: `admin@ecommerce.com`
     - Password: `admin123`

3. **Start the server:**
   ```bash
   npm run dev
   ```

4. **Run setup (in another terminal):**
   ```bash
   npm run setup
   ```

5. **Access admin panel:**
   - Visit: `http://localhost:5000/admin`
   - Login with admin credentials

## API Endpoints

### Authentication
- `POST /api/auth/signup` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update user profile
- `POST /api/auth/change-password` - Change password

### Admin
- `POST /api/admin/login` - Admin login
- `GET /api/admin/dashboard` - Dashboard statistics
- `GET /api/admin/users` - Get all users
- `PUT /api/admin/users/:id` - Update user
- `DELETE /api/admin/users/:id` - Delete user
- `POST /api/admin/create-admin` - Create admin (initial setup)

### Categories
- `GET /api/categories` - Get all categories
- `GET /api/categories/:id` - Get single category
- `POST /api/categories` - Create category (Admin only)
- `PUT /api/categories/:id` - Update category (Admin only)
- `DELETE /api/categories/:id` - Delete category (Admin only)

### Products
- `GET /api/products` - Get all products (with filtering)
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (Admin only)
- `PUT /api/products/:id` - Update product (Admin only)
- `DELETE /api/products/:id` - Delete product (Admin only)
- `GET /api/products/featured/list` - Get featured products
- `GET /api/products/sale/list` - Get products on sale

### Utility
- `GET /api/health` - Health check
- `GET /` - API information

## Admin Panel Features

1. **Dashboard**
   - Total users, products, categories statistics
   - Quick overview of system status

2. **Category Management**
   - Add/Edit/Delete categories
   - Upload category images
   - Toggle active/inactive status

3. **Product Management**
   - Add/Edit/Delete products
   - Upload multiple product images
   - Set pricing and discounts
   - Manage stock levels
   - Set featured status
   - Add tags and specifications

4. **User Management**
   - View all registered users
   - Verify/Unverify users
   - Delete user accounts

## File Upload

The API supports image uploads for:
- Category images: `uploads/categories/`
- Product images: `uploads/products/`
- User avatars: `uploads/avatars/`

Files are served statically at `/uploads/` endpoint.

## Environment Variables

```env
NODE_ENV=development
PORT=5000

# Database
MONGODB_URI=mongodb://localhost:27017/ecommerce-website

# JWT
JWT_SECRET=your-secret-key
JWT_EXPIRE=7d

# Admin Credentials
ADMIN_EMAIL=admin@ecommerce.com
ADMIN_PASSWORD=admin123

# File Upload
MAX_FILE_SIZE=5000000
UPLOAD_PATH=./uploads

# CORS
FRONTEND_URL=http://localhost:5173
```

## Scripts

- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon
- `npm run setup` - Initialize admin user and sample data

## Project Structure

```
backend/
├── config/
│   └── database.js          # MongoDB connection
├── middleware/
│   ├── auth.js              # Authentication middleware
│   └── upload.js            # File upload middleware
├── models/
│   ├── User.js              # User model
│   ├── Category.js          # Category model
│   └── Product.js           # Product model
├── routes/
│   ├── auth.js              # Authentication routes
│   ├── admin.js             # Admin routes
│   ├── categories.js        # Category routes
│   └── products.js          # Product routes
├── public/
│   ├── admin-login.html     # Admin login page
│   └── admin-dashboard.html # Admin dashboard
├── uploads/                 # File uploads directory
├── .env                     # Environment variables
├── server.js                # Main server file
├── setup.js                 # Setup script
└── README.md               # This file
```

## Security Features

- Password hashing with bcrypt
- JWT token authentication
- Input validation and sanitization
- File type restrictions for uploads
- Admin role verification
- CORS configuration
- Error handling

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License
