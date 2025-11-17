from flask import Flask, jsonify, request
from flask_cors import CORS
from datetime import datetime
import os
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)
CORS(app)

PORT = int(os.getenv('PORT', 4002))

# In-memory product database (for demo purposes)
products = [
    {
        'id': 1,
        'name': 'Wireless Headphones',
        'description': 'High-quality wireless headphones with noise cancellation',
        'price': 149.99,
        'category': 'Electronics',
        'stock': 50,
        'createdAt': datetime.now().isoformat()
    },
    {
        'id': 2,
        'name': 'Smart Watch',
        'description': 'Feature-rich smartwatch with health tracking',
        'price': 299.99,
        'category': 'Electronics',
        'stock': 30,
        'createdAt': datetime.now().isoformat()
    },
    {
        'id': 3,
        'name': 'Laptop Stand',
        'description': 'Ergonomic aluminum laptop stand',
        'price': 49.99,
        'category': 'Accessories',
        'stock': 100,
        'createdAt': datetime.now().isoformat()
    },
    {
        'id': 4,
        'name': 'Mechanical Keyboard',
        'description': 'RGB mechanical keyboard with cherry MX switches',
        'price': 129.99,
        'category': 'Electronics',
        'stock': 45,
        'createdAt': datetime.now().isoformat()
    },
    {
        'id': 5,
        'name': 'USB-C Hub',
        'description': 'Multi-port USB-C hub with HDMI and ethernet',
        'price': 79.99,
        'category': 'Accessories',
        'stock': 75,
        'createdAt': datetime.now().isoformat()
    }
]

@app.route('/health', methods=['GET'])
def health_check():
    return jsonify({
        'status': 'healthy',
        'service': 'product-service',
        'timestamp': datetime.now().isoformat()
    })

@app.route('/', methods=['GET'])
def get_all_products():
    """Get all products"""
    category = request.args.get('category')
    
    if category:
        filtered_products = [p for p in products if p['category'].lower() == category.lower()]
        return jsonify(filtered_products)
    
    return jsonify(products)

@app.route('/<int:product_id>', methods=['GET'])
def get_product(product_id):
    """Get a specific product by ID"""
    product = next((p for p in products if p['id'] == product_id), None)
    
    if not product:
        return jsonify({'error': 'Product not found'}), 404
    
    return jsonify(product)

@app.route('/', methods=['POST'])
def create_product():
    """Create a new product"""
    data = request.get_json()
    
    required_fields = ['name', 'description', 'price', 'category', 'stock']
    if not all(field in data for field in required_fields):
        return jsonify({'error': 'Missing required fields'}), 400
    
    new_product = {
        'id': len(products) + 1,
        'name': data['name'],
        'description': data['description'],
        'price': float(data['price']),
        'category': data['category'],
        'stock': int(data['stock']),
        'createdAt': datetime.now().isoformat()
    }
    
    products.append(new_product)
    
    return jsonify({
        'message': 'Product created successfully',
        'product': new_product
    }), 201

@app.route('/<int:product_id>', methods=['PUT'])
def update_product(product_id):
    """Update an existing product"""
    product = next((p for p in products if p['id'] == product_id), None)
    
    if not product:
        return jsonify({'error': 'Product not found'}), 404
    
    data = request.get_json()
    
    if 'name' in data:
        product['name'] = data['name']
    if 'description' in data:
        product['description'] = data['description']
    if 'price' in data:
        product['price'] = float(data['price'])
    if 'category' in data:
        product['category'] = data['category']
    if 'stock' in data:
        product['stock'] = int(data['stock'])
    
    return jsonify({
        'message': 'Product updated successfully',
        'product': product
    })

@app.route('/<int:product_id>/stock', methods=['PATCH'])
def update_stock(product_id):
    """Update product stock"""
    product = next((p for p in products if p['id'] == product_id), None)
    
    if not product:
        return jsonify({'error': 'Product not found'}), 404
    
    data = request.get_json()
    
    if 'quantity' not in data:
        return jsonify({'error': 'Quantity is required'}), 400
    
    quantity = int(data['quantity'])
    
    if product['stock'] + quantity < 0:
        return jsonify({'error': 'Insufficient stock'}), 400
    
    product['stock'] += quantity
    
    return jsonify({
        'message': 'Stock updated successfully',
        'product': product
    })

@app.route('/info', methods=['GET'])
def service_info():
    return jsonify({
        'service': 'Product Service',
        'version': '1.0.0',
        'language': 'Python',
        'framework': 'Flask',
        'endpoints': {
            'getAllProducts': 'GET /',
            'getProduct': 'GET /:id',
            'createProduct': 'POST /',
            'updateProduct': 'PUT /:id',
            'updateStock': 'PATCH /:id/stock',
            'health': 'GET /health',
            'info': 'GET /info'
        }
    })

@app.errorhandler(404)
def not_found(error):
    return jsonify({'error': 'Endpoint not found'}), 404

@app.errorhandler(500)
def internal_error(error):
    return jsonify({'error': 'Internal server error', 'message': str(error)}), 500

if __name__ == '__main__':
    print(f'🛍️  Product Service running on port {PORT}')
    app.run(host='0.0.0.0', port=PORT, debug=True)
