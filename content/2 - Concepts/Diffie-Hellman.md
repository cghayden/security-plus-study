
Diffie-Hellman is a key exchange algorithm that *allows two parties to securely establish a shared secret over an insecure network without transmitting the secret itself*.  ( used to establish and exchange asymmetric keys over an insecure medium. )

  https://networklessons.com/miscellaneous/introduction-to-diffie-hellman-key-exchange
## Key Points  
- Solves the problem of securely exchanging encryption keys.  
- Creates a shared secret that both parties can use for encryption.  
- The shared secret is never sent across the network.  
- Commonly used in VPNs, [[TLS]], and secure communications.  
- Provides the foundation for session key generation.  
  - uses modular logarithms as the 'hard problem'
## How It Works  
1. Two parties exchange public values.  
2. Each party performs a mathematical calculation using its private value.  
3. Both parties independently arrive at the same shared secret.  
4. The shared secret is used to derive encryption keys.  
  
## Provides  
- Secure key exchange  
  
## Does Not Provide  
- Encryption of data  
- Authentication of identity  

## Security Status Today:
Diffie-Hellman remains secure for key exchange, but modern systems use stronger parameters and increasingly use Elliptic Curve Diffie-Hellman ([[ECDH]]).
Its security relies on the difficulty of solving the Discrete Logarithm Problem

Given the public values exchanged between two parties, an attacker should not be able to compute the shared secret.

With sufficiently large parameters, this remains computationally infeasible.
#### Key Sizes:
- 512-bit is broken.
- 768-bit is considered broken.
- 1024-bit is no longer considered sufficiently secure.

## The Biggest Weakness Isn't the Math

The biggest practical issue is:
### Man-in-the-Middle Attacks

Diffie-Hellman alone does not authenticate the participants.
An attacker could sit between:

```
Alice ←→ Attacker ←→ Bob
```

and establish separate shared secrets with each side.
That's why Diffie-Hellman is usually paired with:
- Certificates
- RSA
- ECDSA
- Pre-shared keys

to verify identity.

## Security+ Note  
Diffie-Hellman solves the key exchange problem but does not verify who the other party is. Authentication is typically provided by certificates, [[RSA]], or digital signatures.  
  
## Common Uses  
- [[IKE]] and IPSec VPNs  
- [[TLS]]  
- Secure Shell (SSH)  
- HTTPS  
  
## Advantages  
- Shared secret is never transmitted.  
- Works over untrusted networks.  
- Widely used and well understood.  
  
## Vulnerabilities  
- Susceptible to man-in-the-middle (MITM) attacks if authentication is not used.  
- Often paired with certificates or digital signatures to verify identities.  
  
## Related Concepts  
- [[IKE]]  
- [[IPSec]]  
- [[TLS]]  
- [[RSA]]  
- [[Certificates]]  
- [[Public Key Cryptography]]