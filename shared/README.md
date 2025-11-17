# Shared Utilities

This directory contains shared utilities and types used across multiple services.

**Note:** This is a shared library and should NOT be containerized independently. 
It's meant to be imported by other services.

The containerization-assist tool should automatically exclude this from containerization 
based on its detection criteria.

## Contents

- `index.js` - Common utility functions
- Type definitions and interfaces
- Shared constants

## Usage

Services can import these utilities:

```javascript
const { formatCurrency, isValidEmail } = require('@ecommerce/shared');
```
