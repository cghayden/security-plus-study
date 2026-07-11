
**Internet Protocol Security** (IPSec) is a suite of protocols that provides secure communication by encrypting and authenticating IP traffic. IPSec is commonly used to create Virtual Private Networks (VPNs) over untrusted networks such as the Internet.

## Key Points
- Operates at Layer 3 (Network Layer) of the OSI model.
- Provides CIA - confidentiality, integrity, and authentication.
- Commonly used for site-to-site and remote-access VPNs.
- Can protect all IP traffic regardless of the application being used.
- Supports both IPv4 and IPv6.

## Components

### [[AH]] (Authentication Header)
- Provides authentication and integrity.
- Does **not** provide encryption.
- Rarely used in modern deployments.

### [[ESP]] (Encapsulating Security Payload)
- Provides encryption, authentication, and integrity.
- Most commonly used IPSec protocol.

### [[IKE]] (Internet Key Exchange)
- Negotiates security associations ([[SA]]).
- Handles authentication and key exchange.
- Establishes secure IPSec tunnels.

## Modes
### Transport Mode
- Encrypts only the payload of the IP packet.
- Original IP header remains visible.
- Typically used for host-to-host communication.

### Tunnel Mode
- Encrypts the entire original IP packet.
- Adds a new IP header.    
- Most common mode for VPNs.
    
## Common Uses
- Site-to-site VPNs
- Remote-access VPNs
- Secure communication between branch offices    
- Secure communication across untrusted networks
## Security+ Notes
- IPSec = VPNs.
- AH = Authentication and Integrity only.
- ESP = Encryption + Authentication + Integrity.
- Tunnel Mode is more common than Transport Mode.
- IKE is responsible for key exchange and tunnel setup.

## Example Questions
A network engineer has the task of creating a remote access solution for a global enterprise. The solution should secure encrypted communication for the company’s employees worldwide and detect potential security threats in real time. Which configuration should the network engineer deploy to meet these requirements?
- A VPN using internet key exchange and IPSec protocols secures remote access and communication. An inline IDS detects potential security threats in real time.

## Related Acronyms
- [[AH]]
- [[ESP]]
- [[IKE]]
- [[VPN]]
    
## Related Concepts
- [[TLS]]
- [[SASE]]
- [[SD-WAN]]
- [[Self Encrypting Drives]]    
- [[PKI]]

For Security+, if you only remember three things about IPSec, make them:
1. **Layer 3 VPN technology**
2. **ESP provides encryption**
3. **Tunnel Mode is the typical VPN mode**



