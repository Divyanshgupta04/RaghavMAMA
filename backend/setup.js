const axios = require('axios');
require('dotenv').config();

const API_BASE = `http://localhost:${process.env.PORT || 5000}/api`;

console.log('🚀 Starting Backend Setup...\n');

// Test server connection
async function testConnection() {
  try {
    console.log('⚡ Testing server connection...');
    const response = await axios.get(`${API_BASE}/health`);
    console.log('✅ Server is running successfully!');
    console.log('📡 Server response:', response.data.message);
    return true;
  } catch (error) {
    console.error('❌ Server connection failed:', error.message);
    console.log('💡 Make sure to run "npm run dev" in the backend directory first');
    return false;
  }
}

// Create initial admin user
async function createAdminUser() {
  try {
    console.log('\n👤 Setting up admin user...');
    const response = await axios.post(`${API_BASE}/admin/create-admin`);
    
    if (response.data.success) {
      console.log('✅ Admin user created successfully!');
      console.log('📧 Admin Email:', process.env.ADMIN_EMAIL || 'admin@ecommerce.com');
      console.log('🔑 Admin Password:', process.env.ADMIN_PASSWORD || 'admin123');
      console.log('🌐 Admin Login URL: http://localhost:5000/admin');
    }
  } catch (error) {
    if (error.response?.data?.message?.includes('already exists')) {
      console.log('ℹ️  Admin user already exists');
    } else {
      console.error('❌ Failed to create admin user:', error.response?.data?.message || error.message);
    }
  }
}

// Create sample categories
async function createSampleCategories() {
  try {
    console.log('\n📂 Setting up sample categories...');
    
    // First, login as admin to get token
    const loginResponse = await axios.post(`${API_BASE}/admin/login`, {
      email: process.env.ADMIN_EMAIL || 'admin@ecommerce.com',
      password: process.env.ADMIN_PASSWORD || 'admin123'
    });
    
    if (!loginResponse.data.success) {
      throw new Error('Failed to login as admin');
    }
    
    const token = loginResponse.data.data.token;
    const headers = { Authorization: `Bearer ${token}` };
    
    const sampleCategories = [
      { name: 'Electronics', description: 'Electronic gadgets and devices' },
      { name: 'Clothing', description: 'Fashion and apparel' },
      { name: 'Books', description: 'Books and educational materials' },
      { name: 'Home & Garden', description: 'Home improvement and gardening' },
      { name: 'Sports', description: 'Sports and outdoor equipment' }
    ];
    
    let created = 0;
    for (const category of sampleCategories) {
      try {
        await axios.post(`${API_BASE}/categories`, category, { headers });
        created++;
      } catch (error) {
        if (error.response?.data?.message?.includes('already exists')) {
          console.log(`ℹ️  Category '${category.name}' already exists`);
        }
      }
    }
    
    console.log(`✅ Created ${created} sample categories`);
    
  } catch (error) {
    console.error('❌ Failed to create sample categories:', error.response?.data?.message || error.message);
  }
}

// Main setup function
async function runSetup() {
  console.log('🔧 Backend Setup for E-commerce Website');
  console.log('=====================================\n');
  
  // Test connection first
  const connected = await testConnection();
  if (!connected) {
    return;
  }
  
  // Setup admin user
  await createAdminUser();
  
  // Create sample data
  await createSampleCategories();
  
  console.log('\n🎉 Setup completed successfully!');
  console.log('=====================================');
  console.log('📋 What you can do now:');
  console.log('   1. Visit http://localhost:5000/admin to access admin panel');
  console.log('   2. Login with the admin credentials shown above');
  console.log('   3. Add categories and products through the admin interface');
  console.log('   4. Test API endpoints at http://localhost:5000/api');
  console.log('\n📖 API Documentation:');
  console.log('   - Auth: http://localhost:5000/api/auth');
  console.log('   - Admin: http://localhost:5000/api/admin');
  console.log('   - Categories: http://localhost:5000/api/categories');
  console.log('   - Products: http://localhost:5000/api/products');
  console.log('   - Health: http://localhost:5000/api/health\n');
}

// Run setup
runSetup().catch(error => {
  console.error('❌ Setup failed:', error.message);
  process.exit(1);
});
