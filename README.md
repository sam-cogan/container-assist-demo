# E-Commerce Multi-Service Demo Application

A comprehensive multi-service e-commerce application designed to demonstrate the **Azure Containerization Assist** tool's capabilities with monorepo structures and multi-language microservices.

## 🎯 Purpose

This demo showcases a realistic microservices architecture that is perfect for demonstrating containerization patterns:

- **Multi-language services** (JavaScript, Python, Java)
- **Different frameworks** (Next.js, Express, Flask, Spring Boot)
- **Monorepo structure** with npm workspaces
- **Service dependencies** and API gateway pattern
- **Shared libraries** (to test exclusion logic)

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        Frontend (Next.js)                    │
│                     Port 3000 - React/TypeScript             │
└────────────────────────┬────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────┐
│                    API Gateway (Express)                     │
│              Port 4000 - Routes to all services              │
└───┬──────────────────┬──────────────────┬───────────────────┘
    │                  │                  │
    ▼                  ▼                  ▼
┌──────────┐    ┌──────────┐    ┌────────────┐
│  User    │    │ Product  │    │   Order    │
│ Service  │    │ Service  │    │  Service   │
│ (Express)│    │ (Flask)  │    │  (Spring)  │
│ Port 4001│    │Port 4002 │    │ Port 4003  │
└──────────┘    └──────────┘    └────────────┘
```

## 📦 Services

### Frontend Service (Next.js)
- **Path:** `services/frontend`
- **Language:** TypeScript/React
- **Port:** 3000
- **Features:** Product catalog, shopping cart, user interface

### API Gateway (Node.js/Express)
- **Path:** `services/api-gateway`
- **Language:** JavaScript
- **Port:** 4000
- **Features:** Routes requests to backend services, CORS handling

### User Service (Node.js/Express)
- **Path:** `services/user-service`
- **Language:** JavaScript
- **Port:** 4001
- **Features:** User authentication, JWT tokens, profile management

### Product Service (Python/Flask)
- **Path:** `services/product-service`
- **Language:** Python
- **Port:** 4002
- **Features:** Product catalog, inventory management

### Order Service (Java/Spring Boot)
- **Path:** `services/order-service`
- **Language:** Java 17
- **Port:** 4003
- **Features:** Order processing, status management

### Shared Library
- **Path:** `shared/`
- **Purpose:** Shared utilities (should be excluded from containerization)

## 🚀 Using Azure Containerization Assist

This application is designed to work seamlessly with the [Azure Containerization Assist MCP Server](https://github.com/Azure/containerization-assist).

### Setup

1. **Install the Containerization Assist MCP Server:**

```bash
# Add to VS Code settings (.vscode/mcp.json)
{
  "servers": {
    "containerization-assist": {
      "command": "npx",
      "args": ["-y", "containerization-assist-mcp", "start"],
      "env": {
        "DOCKER_SOCKET": "/var/run/docker.sock",
        "LOG_LEVEL": "info"
      }
    }
  }
}
```

2. **Restart VS Code** to enable the MCP server in GitHub Copilot.

### Containerization Workflow

Use natural language with GitHub Copilot to containerize the application:

#### Step 1: Analyze the Repository
```
"Analyze my monorepo for containerization"
```

The tool will detect:
- 5 independently deployable services
- Multiple languages (TypeScript, JavaScript, Python, Java)
- Different build systems (npm, pip, Maven)
- Shared library (which should be excluded)

#### Step 2: Generate Dockerfiles
```
"Generate Dockerfiles for all services with security best practices"
```

The tool will automatically create optimized Dockerfiles for:
- `services/frontend/Dockerfile` (Node.js multi-stage build)
- `services/api-gateway/Dockerfile` (Node.js)
- `services/user-service/Dockerfile` (Node.js)
- `services/product-service/Dockerfile` (Python)
- `services/order-service/Dockerfile` (Java/Maven)

The `shared/` directory will be automatically excluded.

#### Step 3: Build Images
```
"Build Docker images for all services"
```

Or build individually:
```
"Build Docker image for user-service tagged as user-service:v1.0.0"
```

#### Step 4: Scan for Security Issues
```
"Scan all images for vulnerabilities"
```

The tool uses Trivy to identify security issues and provides remediation guidance.

#### Step 5: Generate Kubernetes Manifests
```
"Generate Kubernetes manifests for all services"
```

Creates deployment manifests with:
- Deployments for each service
- Services for network exposure
- ConfigMaps for configuration
- Resource limits and health checks

#### Step 6: Deploy to Kubernetes
```
"Prepare my cluster and deploy to the default namespace"
```

#### Step 7: Verify Deployment
```
"Verify the deployment is healthy"
```

## 🛠️ Development Setup (Without Containerization)

If you want to run the services locally for development:

### Prerequisites
- Node.js 20+
- Python 3.9+
- Java 17+
- Maven 3.6+

### Install Dependencies

```bash
# Install Node.js services
npm install

# Install Python dependencies
cd services/product-service
pip install -r requirements.txt
cd ../..

# Install Java dependencies
cd services/order-service
mvn install
cd ../..
```

### Run Services

```bash
# Terminal 1 - Frontend
npm run dev:frontend

# Terminal 2 - API Gateway
npm run dev:gateway

# Terminal 3 - User Service
npm run dev:users

# Terminal 4 - Product Service
npm run dev:products

# Terminal 5 - Order Service
npm run dev:orders
```

Access the application at http://localhost:3000

## 🎓 Demo Script

Here's a suggested script for demonstrating the containerization-assist tool:

1. **Show the monorepo structure**
   - Explain the multi-service architecture
   - Point out different languages and frameworks

2. **Analyze the repository**
   - Let the AI detect services and technologies
   - Show that shared library is excluded

3. **Generate Dockerfiles**
   - Show AI-generated, optimized Dockerfiles
   - Highlight security best practices (non-root users, multi-stage builds)
   - Point out language-specific optimizations

4. **Build and scan images**
   - Demonstrate security scanning
   - Show vulnerability remediation suggestions

5. **Generate K8s manifests**
   - Show complete deployment configurations
   - Highlight resource limits, health checks, service discovery

6. **Deploy and verify**
   - Deploy to a local or cloud Kubernetes cluster
   - Verify all services are running and healthy

## 🔍 What Makes This a Good Demo

- ✅ **Multi-language support** - JavaScript, Python, Java
- ✅ **Monorepo detection** - Tests workspace/module detection
- ✅ **Shared library exclusion** - Verifies intelligent filtering
- ✅ **Different frameworks** - Shows framework-specific optimizations
- ✅ **Realistic architecture** - API gateway, microservices pattern
- ✅ **Multiple build systems** - npm, pip, Maven
- ✅ **Service dependencies** - Demonstrates service mesh patterns

## 📝 Key Features to Highlight

### Intelligent Detection
The tool automatically identifies:
- Service boundaries in the monorepo
- Programming languages and versions
- Framework-specific requirements
- Build tool configurations

### Security Best Practices
Generated Dockerfiles include:
- Non-root user execution
- Multi-stage builds to minimize image size
- No hardcoded secrets
- Security scanning with Trivy
- Minimal base images

### Production-Ready Manifests
Kubernetes manifests include:
- Health checks (liveness/readiness probes)
- Resource limits and requests
- ConfigMaps for environment configuration
- Service discovery and load balancing
- Horizontal pod autoscaling considerations

## 🤖 Expected Tool Behavior

When you analyze this repository, the containerization-assist tool should:

1. ✅ Detect this as a monorepo (npm workspaces)
2. ✅ Identify 5 deployable modules (all services)
3. ✅ Exclude the `shared/` directory
4. ✅ Detect languages: TypeScript (frontend), JavaScript (gateway, users), Python (products), Java (orders)
5. ✅ Generate appropriate Dockerfiles for each language/framework
6. ✅ Create coordinated Kubernetes manifests for all services
7. ✅ Set up proper service networking and dependencies

## 📚 Additional Resources

- [Azure Containerization Assist GitHub](https://github.com/Azure/containerization-assist)
- [Containerization Best Practices](https://docs.docker.com/develop/dev-best-practices/)
- [Kubernetes Documentation](https://kubernetes.io/docs/)

## 📄 License

MIT

---

**Happy Containerizing! 🐳**
