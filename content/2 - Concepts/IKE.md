**Internet Key Exchange**

is the key-management protocol used by [[IPSec]]

Internet Key Exchange was specifically designed to establish Security Associations and exchange keys for [[IPSec]].

Negotiates keys and security parameters for [[IPSec]]

It is responsible for:  
- Negotiating Security Associations (SAs)  
- Exchanging cryptographic keys  
- Authenticating peers  
- Selecting encryption and integrity algorithms

ISAKMP/IKE  
↓  
Creates  
↓  
Security Association
↓  
Used By  
↓  
[[AH]] / [[ESP]]  
↓  
Protect [[IPSec]] Traffic

IKE is closely associated with [[IPSec]] and is rarely encountered outside of IPSec VPN implementations.

Think of IKE as:
the setup and negotiation process for the secure tunnel
Internet Key Exchange can use:
- certificates
- pre-shared keys
- digital signatures
to authenticate both sides before establishing the VPN tunnel.