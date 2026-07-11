
A **microservices architecture** breaks a large application into many small, independent services.

Instead of:

One Large Application
├─ User Accounts
├─ Product Catalog
├─ Shopping Cart
├─ Payments
└─ Shipping

You have:
User Service
Product Service
Cart Service
Payment Service
Shipping Service

Each service can be developed, updated, and scaled independently.

### Benefits
- Easier to maintain
- Faster development
- Individual services can scale separately
- Fault isolation (one service failing doesn't necessarily crash everything)

### Security+ angle

Security concerns include:
- More APIs to secure
- More network communication between services
- Increased authentication and authorization requirements
- Need for encryption between services

Common controls:
- API gateways
- TLS encryption
- Identity and access management (IAM)
- Service authentication (tokens, certificates)

### Exam clue
If the question describes:
- A large monolithic application
- Difficulty maintaining code
- Need for independent scaling
- Faster deployments

Think **Microservices**.