# iTick SDK Example Guide

Welcome to the iTick SDK example tutorial! This guide contains complete example code from beginner to advanced levels.

## 📚 Example Directory

### Quick Start (5 Minutes)

- **[01-quickstart.html](./01-quickstart.html)** - The simplest usage example
  - Create client instance
  - Retrieve stock quotes
  - Basic error handling

### Initialization and Configuration ⭐

- **[02-initialization.html](./02-initialization.html)** - Complete guide to ClientOptions configuration
  - Default parameters
  - Custom baseURL and wssURL
  - Environment variable configuration
  - **Production environment vs Free trial environment**
  - Multi-client scenarios

### HTTP Interface

- **[03-http-requests.html](./03-http-requests.html)** - Comprehensive guide to all data endpoints
  - Tick data (latest trades)
  - Quote data (real-time market data)
  - Depth data (order book depth)
  - Kline data (candlestick/OHLC data)
  - Batch requests

### WebSocket - Single Instance

- **[04-websocket-single.html](./04-websocket-single.html)** - WebSocket connection for single client instance
  - Basic connection
  - Message handling
  - Error handling
  - Custom WebSocket URL
  - Connection state monitoring

### Error Handling

- **[05-error-handling.html](./05-error-handling.html)** - Complete error handling guide
  - Basic error handling
  - Retry mechanism (exponential backoff)
  - Timeout control
  - WebSocket disconnection and reconnection
  - Production-grade error handling wrapper

### Real-World Application

- **[06-real-app-monitor.html](./06-real-app-monitor.html)** - Real-time stock monitoring application
  - Practical application example
  - Formatted output
  - Real-time updates
  - Professional UI design

### Advanced Usage

- **[07-advanced-usage.html](./07-advanced-usage.html)** - Production-level best practices
  - Multi-environment configuration management
  - Modular architecture
  - Type-safe data handling
  - Caching strategies
  - Performance monitoring metrics

## 🚀 Quick Start

### 1. Set Environment Variables

# Use production environment

export ITICK_TOKEN="your-api-token"
export API_BASE_URL="https://api.itick.org/stock"
export API_WSS_URL="wss://api.itick.org/stock"

# Or use free trial environment

export ITICK_TOKEN="your-trial-token"
export API_BASE_URL="https://api-free.itick.org/stock"
export API_WSS_URL="wss://api-free.itick.org/stock"

### 2. Run the Simplest Example

example/01-quickstart.html

### 3. Learn Other Examples Sequentially

example/02-initialization.html # Learn configuration
example/03-http-requests.html # Learn HTTP interface
example/04-websocket-single.html # Learn WebSocket
example/05-error-handling.html # Learn error handling
example/06-real-app-monitor.html # View complete application
example/07-advanced-usage.html # Learn best practices

## 📍 API Endpoint Reference

### Official Documentation

[View complete API endpoint list](https://docs.itick.org/api-url.md)

### Production Environment

Stocks: https://api.itick.org/stock | wss://api.itick.org/stock
Futures: https://api.itick.org/future | wss://api.itick.org/future
Funds: https://api.itick.org/fund | wss://api.itick.org/fund
Forex: https://api.itick.org/forex | wss://api.itick.org/forex
Indices: https://api.itick.org/indices | wss://api.itick.org/indices
Crypto: https://api.itick.org/crypto | wss://api.itick.org/crypto

### Free Trial Environment

Stocks: https://api-free.itick.org/stock | wss://api-free.itick.org/stock
Futures: https://api-free.itick.org/future | wss://api-free.itick.org/future
Funds: https://api-free.itick.org/fund | wss://api-free.itick.org/fund
Forex: https://api-free.itick.org/forex | wss://api-free.itick.org/forex
Indices: https://api-free.itick.org/indices | wss://api-free.itick.org/indices
Crypto: https://api-free.itick.org/crypto | wss://api-free.itick.org/crypto

## 💡 Common Use Cases

### Use Case 1: Get Latest Stock Quotes

example/01-quickstart.html

### Use Case 2: Monitor Multiple Stocks in Real-Time

example/06-real-app-monitor.html

### Use Case 3: Establish WebSocket Connection for Real-Time Push

example/04-websocket-single.html

### Use Case 4: Implement Complete Error Handling

example/05-error-handling.html

### Use Case 5: Build a Complete Production Application

Refer to best practices in 07-advanced-usage.html

## 🔧 Edit and Extend Examples

All examples can be directly modified and used:

# Modify example code

vi example/01-quickstart.html

# Run the modified code

example/01-quickstart.html

## 📝 Code Structure

Each example follows this structure:

```typescript
/**
 * File header comment: explains purpose and usage
 */

// Import necessary modules and types
import { StockClient } from '../src/index';

/**
 * Main demonstration class or function
 */
class/function Demo {
    // Implementation details
}

/**
 * Main function
 */
async function main() {
    // Environment check
    if (!token) {
        console.error('Error message');
        process.exit(1);
    }

    // Run demonstration
}

// Start application
main();
```

## 🎯 Learning Recommendations

1. **Learn in order** - Follow the recommended learning path
2. **Practice while learning** - Modify example code to see what happens
3. **Understand the principles** - Don't just look at the code, understand why it's done this way
4. **Refer to documentation** - Check the main README.md for detailed API documentation
5. **Apply to real projects** - Apply learned knowledge to actual projects

## 🐛 Encountering Problems?

### Problem: Token Error

- Verify environment variables are correctly set
- Ensure token validity

### Problem: Connection Timeout

- Check network connectivity
- Verify API endpoints are accessible
- Review timeout handling in 05-error-handling.html

### Problem: WebSocket Connection Failure

- Ensure endpoint supports WebSocket
- Check firewall settings
- Review logs in 04-websocket-single.html

## 📚 Further Reading

- [SDK Documentation](../README.md)
- [Type Definitions](../src/types) - API response types

## ✅ Checklist

After completing all examples, you should be able to:

- [ ] Create and configure iTick client instances
- [ ] Retrieve various market data (Tick, Quote, Depth, Kline)
- [ ] Establish and manage WebSocket connections
- [ ] Implement comprehensive error handling
- [ ] Optimize application performance
- [ ] Deploy in production environments

## 🎉 Next Steps

After completing all examples:

1. Browse [src/](../src/) to review SDK source code
2. Check the main README.md for more configuration options
3. Integrate iTick SDK into your projects
4. Optimize your applications using production-level best practices

Happy coding! If you have any questions, feel free to provide feedback. 🚀
