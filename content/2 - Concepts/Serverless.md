**Serverless** means developers write code without managing the underlying servers.

The cloud provider automatically runs the code when needed.

Examples:
- Amazon Web Services Lambda
- Microsoft Azure Functions
- Google Cloud Functions

Instead of:
Application → Dedicated Server

You have:
Event → Function Runs → Stops

Examples:
- Process an uploaded image
- Send an email when an order is placed
- Validate a login request

### Benefits
- Automatic scaling
- Pay only when code runs
- No server maintenance
- Rapid deployment

## Security concerns include:
- Misconfigured permissions
- Excessive IAM privileges
- Insecure API triggers
- Sensitive data in function code or logs

## Exam clues
If the question emphasizes:

- Event-driven processing
- No server management
- Pay-per-use
- Automatic scaling

Think **Serverless**.

### Example:
A company wants applications to automatically scale in response to workload demand without managing servers.
-> serverless