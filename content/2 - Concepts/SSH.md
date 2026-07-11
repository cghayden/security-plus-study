# Secure SSH Key-Based Authentication Setup

## Overview

SSH key-based authentication allows a client to authenticate to a remote server without transmitting a password. Instead, a cryptographic key pair is used:

- **Private Key** - Remains on the client and must be protected.
- **Public Key** - Installed on the server and may be shared.

This method is generally more secure than password-based authentication and is commonly used for server administration.

---
## Authentication Workflow

```text
Client                          Server
------                          ------

Generate Key Pair
    │
    ├── Private Key (keep)
    └── Public Key
              │
              ▼
      Install Public Key
              │
              ▼
      Attempt SSH Login
              │
              ▼
      Server Verifies Public Key
              │
              ▼
       Access Granted
```

---

## Step 1 - Generate an SSH Key Pair

Generate a new key pair on the client:

```bash
ssh-keygen -t rsa
```

Modern systems often use:

```bash
ssh-keygen -t ed25519
```

This creates:

```text
~/.ssh/id_rsa        # private key
~/.ssh/id_rsa.pub    # public key
```

or

```text
~/.ssh/id_ed25519        # private key
~/.ssh/id_ed25519.pub    # public key
```

---
## Step 2 - Install the Public Key on the Server

The easiest method:

```bash
ssh-copy-id user@server
```

This:
- Creates the `.ssh` directory if needed
- Copies the public key
- Updates `authorized_keys`
- Sets appropriate permissions

---

## Step 3 - Test Authentication

Connect to the server:

```bash
ssh user@server
```

If configured correctly, authentication occurs using the key pair.

---

## Manual Public Key Installation

If `ssh-copy-id` is unavailable:

Copy the public key:

```bash
scp ~/.ssh/id_rsa.pub user@server:~
```

Connect to the server:

```bash
ssh user@server
```

Append the key to `authorized_keys`:

```bash
mkdir -p ~/.ssh
cat id_rsa.pub >> ~/.ssh/authorized_keys
```

Set permissions:

```bash
chmod 700 ~/.ssh
chmod 600 ~/.ssh/authorized_keys
```

---

## SSH Security Considerations

### Protect the Private Key

Never:
- Email the private key
- Copy the private key to the server
- Store the private key in shared locations

Only the public key should be distributed.

---

### Proper Permissions

Recommended:

```bash
chmod 700 ~/.ssh
chmod 600 ~/.ssh/authorized_keys
chmod 600 ~/.ssh/id_rsa
```

Avoid:

```bash
chmod 777 ~/.ssh
```

Overly permissive permissions may cause SSH authentication to fail and weaken security.

---

## Common Security+ Exam Takeaways

### Correct Workflow

```text
Generate Key Pair
        ↓
Install Public Key
        ↓
SSH to Server
        ↓
Verify Authentication
```
