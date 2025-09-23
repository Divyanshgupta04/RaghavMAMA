import axios from 'axios';

const API_BASE = 'http://localhost:5000/api';

// Configure axios
const api = axios.create({
  baseURL: API_BASE,
  withCredentials: true,
});

// Test user authentication
async function testUserAuth() {
  console.log('🧪 Testing User Authentication...\n');

  try {
    // Test 1: User Registration
    console.log('1. Testing user registration...');
    const registerData = {
      name: 'Frontend Test User',
      email: 'frontendtest@example.com', 
      password: '123456'
    };

    const registerResponse = await api.post('/auth/signup', registerData);
    console.log('✅ Registration response:', registerResponse.data);

    // Test 2: User Login
    console.log('\n2. Testing user login...');
    const loginData = {
      email: 'frontendtest@example.com',
      password: '123456'
    };

    const loginResponse = await api.post('/auth/login', loginData);
    console.log('✅ Login response:', loginResponse.data);

    // Test 3: Profile Access with token
    console.log('\n3. Testing profile access...');
    const token = loginResponse.data.data.token;
    
    const profileResponse = await api.get('/auth/profile', {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    console.log('✅ Profile response:', profileResponse.data);

    console.log('\n🎉 User authentication test completed successfully!');
    
  } catch (error) {
    console.error('❌ User auth test failed:', error.message);
    if (error.response) {
      console.error('   Status:', error.response.status);
      console.error('   Data:', error.response.data);
    }
  }
}

testUserAuth();
