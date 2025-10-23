// API Configuration
// This allows the API URL to be configured for different environments

const getApiUrl = () => {
  // Check if we're in development mode
  if (process.env.NODE_ENV === 'development') {
    // In development, use localhost
    //return 'http://localhost:3001';
    return 'https://financeapi.iqbaldevs.my.id';
  }
  
  // For Cloudflare tunneling, you need to manually set the API URL
  // Uncomment and replace with your actual tunnel URL:
  
  // Option 1: If you set up a separate tunnel for your API server
  // return 'https://api.your-tunnel-url.com';
  
  // Option 2: If you set up a tunnel with port 3001
  // return 'https://your-tunnel-url.com:3001';
  
  // Option 3: If you configured your API to serve from the same tunnel
  // return 'https://your-tunnel-url.com/api';
  
  // For now, return localhost (you need to configure this)
  //return 'http://localhost:3001';
  return 'https://financeapi.iqbaldevs.my.id';
};

export const API_BASE_URL = getApiUrl();

// Instructions for Cloudflare tunneling:
// 1. Set up a tunnel for your API server (port 3001)
// 2. Get the tunnel URL (e.g., https://api-abc123.trycloudflare.com)
// 3. Uncomment one of the options above and replace with your tunnel URL
// 4. Or set up your API to serve from the same tunnel with a different path
