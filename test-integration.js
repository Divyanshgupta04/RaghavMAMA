import axios from 'axios';
import FormData from 'form-data';

const API_BASE = 'http://localhost:5000/api';

async function testIntegration() {
  console.log('🧪 Testing Backend-Frontend Integration...\n');

  try {
    // 1. Test admin login
    console.log('1. Testing admin login...');
    const loginResponse = await axios.post(`${API_BASE}/admin/login`, {
      email: 'admin@ecommerce.com',
      password: 'admin123'
    });
    
    const adminToken = loginResponse.data.data.token;
    console.log('✅ Admin login successful');

    // 2. Test categories endpoint
    console.log('\n2. Testing categories...');
    const categoriesResponse = await axios.get(`${API_BASE}/categories`);
    console.log('Categories response:', categoriesResponse.data);
    const categories = categoriesResponse.data.data.categories || [];
    console.log(`✅ Found ${categories.length} categories`);

    // 3. Test products endpoint
    console.log('\n3. Testing products...');
    const productsResponse = await axios.get(`${API_BASE}/products`);
    console.log('Products response:', productsResponse.data);
    const products = productsResponse.data.data.products || [];
    console.log(`✅ Found ${products.length} products`);

    // 4. Test creating a product (if we have categories)
    if (categories.length > 0) {
      console.log('\n4. Testing product creation...');
      
      const productData = {
        name: 'Test Product',
        description: 'This is a test product created via API',
        price: '99.99',
        stock: '10',
        category: categories[0]._id,
        brand: 'Test Brand',
        images: ['https://via.placeholder.com/400x400/0066cc/ffffff?text=Test+Product']
      };

      const createProductResponse = await axios.post(`${API_BASE}/products`, productData, {
        headers: {
          'Authorization': `Bearer ${adminToken}`,
          'Content-Type': 'application/json'
        }
      });
      
      console.log('✅ Product created successfully');
      console.log(`   Product ID: ${createProductResponse.data.product._id}`);

      // 5. Verify product appears in products list
      console.log('\n5. Verifying product appears in list...');
      const updatedProductsResponse = await axios.get(`${API_BASE}/products`);
      const foundProduct = updatedProductsResponse.data.data.products.find(p => p.name === 'Test Product');
      
      if (foundProduct) {
        console.log('✅ Product successfully appears in product list');
      } else {
        console.log('❌ Product not found in product list');
      }
    }

    console.log('\n🎉 Integration test completed successfully!');
    console.log('\n📋 Next Steps:');
    console.log('   1. Visit http://localhost:5173 to see your frontend');
    console.log('   2. Visit http://localhost:5173/super-admin-portal-secure-2024/login to access admin');
    console.log('   3. Login with admin@ecommerce.com / admin123');
    console.log('   4. Add products through the admin interface');
    console.log('   5. See them appear on the main products page');

  } catch (error) {
    console.error('❌ Integration test failed:', error.message);
    if (error.response) {
      console.error('   Status:', error.response.status);
      console.error('   Data:', error.response.data);
    }
  }
}

testIntegration();
