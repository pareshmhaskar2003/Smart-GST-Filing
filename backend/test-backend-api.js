// Test script to verify backend API integration
// This script tests the clients API endpoints

const BASE_URL = 'http://localhost:3001';

async function testHealthCheck() {
  try {
    const response = await fetch(`${BASE_URL}/health`);
    const data = await response.json();
    console.log('✅ Health Check:', data);
    return true;
  } catch (error) {
    console.error('❌ Health Check Failed:', error.message);
    return false;
  }
}

async function testCreateClient() {
  const testClient = {
    name: "Test Client",
    gstin: "27TEST1234F1Z5",
    phoneNumber: "+91 9876543210",
    email: "test@client.com",
    clientType: "Regular",
    creditLimit: 50000,
    billingAddress: "123 Test Street, Test City",
    shippingAddress: "123 Test Street, Test City"
  };

  try {
    const response = await fetch(`${BASE_URL}/clients`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(testClient),
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    const data = await response.json();
    console.log('✅ Created Client:', data);
    return data;
  } catch (error) {
    console.error('❌ Create Client Failed:', error.message);
    return null;
  }
}

async function testGetAllClients() {
  try {
    const response = await fetch(`${BASE_URL}/clients`);
    
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    const data = await response.json();
    console.log('✅ Get All Clients:', data);
    return data;
  } catch (error) {
    console.error('❌ Get All Clients Failed:', error.message);
    return [];
  }
}

async function testDeleteClient(clientId) {
  try {
    const response = await fetch(`${BASE_URL}/clients/id/${clientId}`, {
      method: 'DELETE',
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    const data = await response.json();
    console.log('✅ Deleted Client:', data);
    return true;
  } catch (error) {
    console.error('❌ Delete Client Failed:', error.message);
    return false;
  }
}

async function runTests() {
  console.log('🚀 Starting Backend API Tests...\n');

  // Test 1: Health Check
  console.log('Test 1: Health Check');
  const healthOk = await testHealthCheck();
  console.log('');

  if (!healthOk) {
    console.log('❌ Health check failed. Make sure backend is running on port 3001');
    return;
  }

  // Test 2: Get all clients (initial state)
  console.log('Test 2: Get All Clients (Initial)');
  const initialClients = await testGetAllClients();
  console.log('');

  // Test 3: Create a client
  console.log('Test 3: Create Client');
  const createdClient = await testCreateClient();
  console.log('');

  if (createdClient) {
    // Test 4: Get all clients (after creation)
    console.log('Test 4: Get All Clients (After Creation)');
    await testGetAllClients();
    console.log('');

    // Test 5: Delete the created client
    console.log('Test 5: Delete Client');
    await testDeleteClient(createdClient.id);
    console.log('');

    // Test 6: Get all clients (after deletion)
    console.log('Test 6: Get All Clients (After Deletion)');
    await testGetAllClients();
    console.log('');
  }

  console.log('✅ Backend API Tests Completed!');
}

// Run the tests
runTests();
