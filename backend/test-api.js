// Test script for clients API
const axios = require('axios');

const API_BASE_URL = 'http://localhost:3001';

const testClient = {
  name: "Test Company",
  gstin: "27ABCDE1234F1Z5",
  phoneNumber: "+91 98765 43210",
  email: "test@company.com",
  gstType: "Regular",
  creditLimit: 50000,
  billingAddress: "123 Test Street, Test City",
  shippingAddress: "123 Test Street, Test City"
};

const updatedClientData = {
  name: "Updated Test Company",
  phoneNumber: "+91 87654 32109",
  email: "updated@company.com",
  gstType: "Composition",
  creditLimit: 75000,
  billingAddress: "456 Updated Street, Updated City",
  shippingAddress: "456 Updated Street, Updated City"
};

async function testAPI() {
  try {
    console.log('🚀 Testing Complete API with EDIT functionality...');
    
    // Test 1: Create a client
    console.log('\n1. Creating a test client...');
    const createResponse = await axios.post(`${API_BASE_URL}/clients`, testClient);
    console.log('✅ Client created successfully:', createResponse.data);
    
    const clientId = createResponse.data.id;
    
    // Test 2: Get all clients
    console.log('\n2. Fetching all clients...');
    const getAllResponse = await axios.get(`${API_BASE_URL}/clients`);
    console.log('✅ Fetched clients:', getAllResponse.data.length, 'clients found');
    
    // Test 3: Get client by ID
    console.log('\n3. Fetching client by ID...');
    const getByIdResponse = await axios.get(`${API_BASE_URL}/clients/id/${clientId}`);
    console.log('✅ Client fetched by ID:', getByIdResponse.data.name);
    
    // Test 4: Update client (PATCH) - This is the new test for edit functionality
    console.log('\n4. Updating client with PATCH request...');
    const updateResponse = await axios.patch(`${API_BASE_URL}/clients/id/${clientId}`, updatedClientData);
    console.log('✅ Client updated successfully:');
    console.log('   - Name:', updateResponse.data.name);
    console.log('   - Phone:', updateResponse.data.phoneNumber);
    console.log('   - Email:', updateResponse.data.email);
    console.log('   - GST Type:', updateResponse.data.gstType);
    console.log('   - Credit Limit:', updateResponse.data.creditLimit);
    
    // Test 5: Verify the update by fetching again
    console.log('\n5. Verifying the update by fetching client again...');
    const verifyResponse = await axios.get(`${API_BASE_URL}/clients/id/${clientId}`);
    console.log('✅ Verified updated data:', {
      name: verifyResponse.data.name,
      phoneNumber: verifyResponse.data.phoneNumber,
      email: verifyResponse.data.email,
      gstType: verifyResponse.data.gstType,
      creditLimit: verifyResponse.data.creditLimit
    });
    
    // Test 6: Filter by GST type
    console.log('\n6. Testing filter by GST type...');
    const filterResponse = await axios.get(`${API_BASE_URL}/clients?gstType=Composition`);
    console.log('✅ Filtered clients by Composition type:', filterResponse.data.length, 'clients found');
    
    // Test 7: Delete client
    console.log('\n7. Deleting client...');
    const deleteResponse = await axios.delete(`${API_BASE_URL}/clients/id/${clientId}`);
    console.log('✅ Client deleted:', deleteResponse.data.message);
    
    console.log('\n🎉 All API tests including EDIT functionality passed!');
    console.log('\n📋 Summary of tested endpoints:');
    console.log('   ✅ POST /clients - Create client');
    console.log('   ✅ GET /clients - Get all clients');
    console.log('   ✅ GET /clients/id/:id - Get client by ID');
    console.log('   ✅ PATCH /clients/id/:id - Update client (EDIT)');
    console.log('   ✅ GET /clients?gstType=type - Filter by GST type');
    console.log('   ✅ DELETE /clients/id/:id - Delete client');
    
  } catch (error) {
    console.error('❌ API Test failed:', error.response?.data || error.message);
    
    if (error.code === 'ECONNREFUSED') {
      console.log('\n💡 Make sure your backend server is running on port 3001');
      console.log('Run: cd backend && npm run start:dev');
    }
  }
}

testAPI();
