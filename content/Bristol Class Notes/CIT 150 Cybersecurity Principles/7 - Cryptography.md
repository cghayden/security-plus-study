# What is cryptography
art of transforming a readable message into a form that is readable only by authorized users
Unencrypted = plaintext, cleartext
Encrypted = ciphertext

traditional = uses known mathematical processes (algorithms) reproduce same result from same input every time, and back again.
a cipher = an algorithm that specifically encrypts or decrypts information

**hash** = a one-way algorithm

not all need keys.
some derive keys from other information, such as identity or attributes

most encryption ciphers require at least one key and plaintext as input
change in key changes output for same plaintext

**2 general categories of encryption ciphers**
private(symmetric) key
public (asymmetric) key

with time and resources, every ciphertext can be cracked

goal = make cost or time to decrypt exceed the cost of the information
keyspace = every possible key

with access to the ciphertext and the decryption cipher, you could brute force by trying every possible key

larger keyspace = more security

most scrutinized cipher = DES Data Encryption Standard (FIPS 46).  72 quadrillion keys with no weakness found

ephemeral keys - new ones for each session
perfect forward secrecy - crack of one session will not compromise other sessions

## 4 goals of encryption
confidentiality
integrity
authentication
nonrepudiation - not possible until asymmetric key

## role of cryptography
protect data at rest and in transit

in transit: - 2 approaches
a) encrypt/decrypt with software before sending
b) encrypt/decrypt as part of the transport protocol
	SSL, [[TLS]], SSH

# Business and Security Requirements for cryptography
## Internal Security
goals:
confidentiality - info readable only by authorized parties
Privacy - protects vs. release of info that could ID someone
Integrity
Authz
Access control

## security in business relationships
goals:
 message authn
 digital signatures
 receipt and confirmation
 nonrepudiation

## security for everyone
anonymity
timestamps
ownership of data
cipher resiliency
support obfuscation - ciphers without key management

# Cryptographic principles, concepts and terminology

## Security Objectives
*The Handbook of Applied Cryptography*
the goals of security initiatives

when trying to solve a business security problem, you need to understand security objectives to know when to use what, as in cryptography
### summary of Information Security Objectives

| Objective                | Steps to take                                     |
| ------------------------ | ------------------------------------------------- |
| Privacy, Confidentiality | keep info secret from all unauthz users           |
| Integrity                | ensure unaltered info                             |
| Entity authn or Identn   | corroborate the ID of an entity                   |
| Message authn            | corroboroate source, authn the origin             |
| Signature authz          | bind info to an entity                            |
| validation               | provide timely authz to use or change info        |
| access control           | restrictions                                      |
| certification            | endirse info by a trusted entity                  |
| timestamping             |                                                   |
| witnessing               |                                                   |
| receipt                  | acknowledge receipt                               |
| confirmation             | acknowledge the provider provided services        |
| ownership                | grant legal rights                                |
| anonymity                | conceal identity                                  |
| non repudiation          | prevent denial of previous actions or commitments |
| revocation               | retract certs or authz                            |
|                          |                                                   |

## general types of security products and services
- Authentication
- Access control / authz
- Assessment and audit
- Security management products
- Perimeter / network security / availability
- Content filtering
- Encryption
- Administration / education
- Outsourcing services / consultants

![[Screenshot 2025-06-04 at 9.49.48 AM.png]]


# algorithms
An encryption algorithm uses the key to encrypt and decrypt... via mathematical substututions, transpositions, permutations, and other operations.

The algorithm is what creates the security, not the key (  a simple shift cipher is an algorithm... not secure... )

what makes an algorithm vary between uses is the key. 

If a shift cipher is using the algorithm of a 10 letter shift on a regular 26 letter alphabet, the formula would be :

x + n = y

x = the current letter/position
n = the key,
y = the position of the cipher letter
keyspace =  26,27


**keyspace** = the number of possible values of the key.
the larger the keyspace, the more computation required by an adversary to try all of them.
longer keys with a strong algorithm usually, = stronger encryption.  ( + key protection and implementation)

A weak key can leak data from plaintext to ciphertext.
a weak key usually has repetition

Elliptic Curve Cryptography, ECC, has shorter keys but very strong

# block and stream ciphers:
output size is the same as the input size
- good for real -time applications like voice and video

## block
data first divided into fixed lengths, then the bits in the block are transformed.
## stream
operate one bit at a time by applying a pseudoramdom key to the plaintext.

# Types of Ciphers

## Transposition
rearrange

tip offs: frequency is same as plaintext
## Substitution
replace, singly or in blocks

key = the substitution method to calculate replacement

## Product and Exponentiation Ciphers
product cipher = a combination of multiple ciphers
- DES - 56 bit key with 16 iterations of substitution and transformation

exponentiation cipher
- RSA
- relies on difficulty of factoring vary large numbers

# [[Symmetric key]] and [[Asymmetric Key]] Cryptography
## [[Symmetric key]] cryptography
uses the same, single shared key to encrypt and decrypt data
limitation is having to share that key
*the algorithms are as secure as anything else; it is the key exchange that is the weak link.*
- one way to solve is to use an out-of-band channel to exchange the key = a different way to share the key than is used to share the encrypted data

faster than asymmetric

often used in combination with asymmetric encryption that is used to share the key.

## key management
**Key management can become a problem:**
with any symmetric ciphers, if you always want communication between 2 individuals to be private to **only** those 2 individuals, the number of keys needed  is :
![[Screenshot 2026-02-10 at 12.43.14 PM.png]]

for 5 users, = 10 unique keys,
for 100 users, 4950 unique keys

users: each pair of users needs a unique key between them
A B C D E
A-B
A-C
A-D
A-E
B-C
B-D
B-E
C-D
C-E
D-E

key management guidelines: all should be defined in key management guidelines and policies
- should be stored and transmitted by secure means
- should be generated by a pseudorandom process to prevent guessing and prediction
- lifetime should correspond to the sensitivity of the data
- should be properly destroyed
## Symmetric Key Standards

weakest --> strongest:
### [[DES]] Data Encryption Standard
**Obsolete**
( IBM - Lucifer )
56 bit key, on 64-bit blocks of data
better for hardware use
can be cracked within a few days

### 3DES - triple DES
3 passes of DES with multiple keys

### CAST
substitution-permutation algo somilar to DES
40 to 256 bit keys

### Blowfish
in v2.5.47 of linux kernel
64 bit block Cipher
32 to 448 bit key length
much faster than DES or IDEA

### [[AES]] Advances Encryption Standard
128, 192, or 256 bits keys
128 bit blocks of data, or variable 

### RC2
variable key
block cipher
drop in for DES
uses a salt

### RC4
variable key stream cipher with byte-oriented operations.
often used by browsers for SSL


### [[IDEA]] - International Data Encryption Algorithm:
64 bit blocks and 128 bit key

### Skipjack
uses 80 bit blocks
developed by NSA

### Quad
stream cipher, supports provable security arguments

## [[Asymmetric Key]] ciphers

"Here's my public key... encrypt the data you want to send me with the public key, and then send it, and I will use my private key to decrypt it."

4 main properties
- two associated algorithms that are inverses of each other exists
	- one algo to encrypt, another to decrypt
- each of the 2 is easy to compute, making them practical
- it is not feasible to derive the 2nd algo from the 1st
	- you can post one key publicly without compromising the second key
	- this is the public - private key pair
- given some random input, you can generate associated key pairs that are inverses of each other

2 mathematically related keys, one private, one public
Data encrypted with the public key can only be decrypted with the private key.

if encrypted with the private key, the public key can decrypt it

based on NP-hard problems: 2\*\*x, not x\*\*2

easy to solve one way but very difficult to solve the other way
backward takes a lot more work than forward 

**disadvantages:**
processing power requirements ... bad for bulk data
risk = possible public key poisoning
### asymmetric algorithms
#### [[Diffie-Hellman]]
used to establish and exchange asymmetric keys over an insecure medium.
uses modular logarithms as the 'hard problem'

#### El Gamal
hybrid algorithm
asymmetric keys to encypt the symmetric key
based on diffie-helman, also uses descrete lagarithms
#### [[RSA]]
Rivest, Shamir, Adleman
based on the difficult problem of factoring two large prime numbers
not used as much anymore due to performance and overhead

#### EEC - Elliptic Curve cryptography
based on solving the elliptic curve discrete lagarithmic property
shorter key lengths and requires less power and memory to operate... good for mobile or low processor power or battery power

## Cryptanalysis and Public vs Private Keys
**Cryptanalysis goals:**
- derive the plaintext
- determine the key
- derive the algo
- solve the math problem used in a cipher

2 ways to break encryption:
- analyze ciphertext to get the plaintext or key
- analyze ciphertext and plaintext to get the key

## 4 basic forms of cryptographic attack
1 COA - Ciphertext-only attack
2 KPA - Known Plaintext attack
	attacker may know some pre-encryption information
	attacker may know some plaintext -> ciphers to then derive the key or algo
3 Chosen-plaintext attack - 
	encrypt information and observe the output
4 Chosen-ciphertext attack
	only for asymmetric key systems and hash functions
	feed information using same cipher and key to see what happens, see the output and then try to find a match 
	rainbow tables of ciphertext



# Keys, Keyspaces, and Key Management
key - an input to a cryptosystem that is used in transforming plaintext in a particular manner

cipher = a task
key = how to do it

Instead of trying to securely share keys, can use a KDC
Key Distribution Center - KDC

need only one secret key pair - between the user and the KDC.
Kerberos
ANSI X9.17

# Digital Signatures, Hash Functions, and asymmetric cryptography

two steps for sender:
1. data is hashed
2. the hash is encrypted ( using sender's private key )
3. the result is the digital signature.
the signature is sent along with the unencrypted message

two steps for recipient:
use the public key of the sender to verify the same process: 
	1. hash the data with the same algorithm as the sender did before they used their private key to encrypt the hash
	2. decrypt the signature with the public key, which yields the hash of the data that the sender calculated
	3. the 2 hashes should match

checksum - a sum that comes from the input of a message with a certain algo.

credit cards use LUHN Formula to calculate a hash digit to prove a valid card number

hash - usually a fixed size "fingerprint" of an input

digital signatures - RSA and DSA
- binds an identity to a message or file
- ensure integrity and source
- asymmetric key cryptography
- use signers public key to create a digest from the signature that was created by the private key.  that digest should match the hash of the message.
![[Screenshot 2025-06-04 at 1.53.55 PM.png]]

RSA = Rivest-Shamir-Adelman algorithm
DSA = Digital Signature Algorithm
SHA = Secure Hash Algorithm

DSA signs the SHA of the message

most commercial systems use RSA
most U.S. government uses DSA and SHA --> DSS Digital Signature Standard

# Reviewed Flow - Digital Signature Authentication using asymmetric cryptography

1. **Client generates a message** (in [[TLS]] this is usually the handshake transcript or key-exchange parameters, not just any random message).
    
2. **Server signs it**:
    - Hashes the message.
    - Uses its **private key** + signature algorithm (RSA, ECDSA, EdDSA, etc.) to generate a **signature** over that hash.
        
3. **Server sends signature to client** (along with the original message if the client didn’t already have it).
    
4. **Client verifies**:
    - Hashes the same message.
    - Uses the **server’s public key** (from the certificate) in the verification algorithm.    
    - The signature operation, when checked with the public key, should yield the same hash the client computed.
    
5. **If they match**:
    - ✅ The server must hold the private key that corresponds to the certificate’s public key.
    - ✅ The certificate is valid (assuming it chains back to a trusted CA).
    - The client can trust the server’s identity.
        
# Subtle Clarification

- With **RSA signatures**, yes, the client literally does something like “decrypt” the signature using the public key to recover the hash.
    
- With **ECDSA/EdDSA**, there isn’t a decryption step — instead, the public key is used in a math check that confirms the signature could only have come from the private key.
# Cryptographic Applications and Uses in Information System Security

**Public Key Infrastructure - PKI**
**PKI** - a set of hardware, software, people, policies, and procedures needed to create,  manage, distribute use, store and revoke digital certificates

Lightweight cryptography for small devices
- GOST 28147-89
- CLEFIA
- Trivium
- low latency algorithms

## Asymmetric Key Solutions
only authorized users should be able to create a key

no need to share private key

can simply remove public keys if necessary

key repositories and services are a point of failure
**key escrow service is a trusted third party with emergency access to keys**

asymmetric keys allow for ad hoc secure communications, ( e-commerce)

### use of asymmetric cryptography in keys in SSL / [[TLS]]

phase 1
client request -->
server responds and sends its public key and cipher preferences
client creates a master key and encrypts it with server's public key
client sends master key to server with a message
client and server then use the master key to encrypt / decrypt

phase 2 ( optional)
serve sends a challenge to the client,
client authenticates itself to the server by returning the client's digital sig on the challenge as well as it publickey sertificate

## Digital Signatures and Certificate Authorities

requires CA Certificate Authority
CA vouches for the validity of the credential
CA org always start with a root certificate,
root cert = a certificate from an originally trusted CA  (from an OS or software manufacturer)
root CAs sign other CAs to create intermediate CAs, which then issue certificates commonly used
creates a linked chain of trust certificate chaining

**most important to keep root CA safe**

## Hash Functions
checksums - simple 
hashes more complex

MD5
128 bits
each input creates a computationally unique hash
not signed - not associated with the originator
only proves integrity of the input

SHA-1
160 bit hash

HMAC - Hashed Message Authentication Code
uses a key to  create the hash

RIPEMD
RACE Integrity Primitives Evaluation Message Digest
functions that provide hash values for a range of applications

### digital signatures from a hash

hash + private key in an asymmetirc key algorithm creates a signature

asymmetric keys required for nonrepudiation because in that case, there is only one private key per person, and only one private key could have made the hash and signature.

( a symmetric key system means the key is shared, so anyone could have created the hash with the key)


![[Screenshot 2025-06-05 at 2.10.58 PM.png]]

## encryption software

**PGP / GPG** - Pretty Good Privacy / Gnu Privacy Guard
**bcrypt**
**PBKDF2** 

# Non-repudiation summary
conditions for non-repudiation:
- effective asymmetric key algo
- strong hash function
- means for private key + hash value to produce digital signature
- optional third party timing device
- agreed upon protocol for validating digital sigs
- secure key mgmt and dist system
- public key repository with an assured level of integrity
- key escrow to produce public keys from reluctant parties
- dispute handling procedures

these steps must all be in writing for solid implementation of non-repudiatioin

# Principles of Certificates and Key Management

Key management encompasses the processes and technologies used to generate, exchange, store, protect, rotate, revoke, and recover cryptographic keys. Strong encryption is only as secure as the methods used to manage its keys.

## Trust Models

### Web of Trust

A decentralized trust model in which users establish trust through trusted peers rather than a central authority.

#### Key Points

- Trust is established through relationships between users.
- No central Certificate Authority (CA) is required.
- Commonly associated with PGP and GPG.
- Trust can be transitive: if Alice trusts Bob and Bob trusts Carol, Alice may choose to trust Carol.

#### Advantages

- No single point of trust.
- Decentralized management.

#### Disadvantages

- Difficult to manage at scale.
- Trust decisions can be subjective.

### PKI

A framework that uses digital certificates and Certificate Authorities (CAs) to establish trust between entities.

#### Key Points

- Provides centralized trust management.
- Uses public/private key pairs.
- Certificates bind identities to public keys.
- Commonly used for HTTPS, VPNs, email encryption, and digital signatures.

#### Components

- Certificate Authority ([[CA]])
- Registration Authority ([[RA]])
- Digital Certificates
- Certificate Revocation Lists ([[CRLs]])
- Online Certificate Status Protocol ([[OCSP]])

## IPSec Key Management

### [[IPSec]]

A suite of protocols that provides confidentiality, integrity, and authentication for IP communications.

#### IPSec - Key Points
- Operates at Layer 3 (Network Layer).
- Commonly used for VPNs.
- Protects IP packets from disclosure and modification.
- Uses Security Associations (SAs) to define security parameters.
- Uses a Security Parameter Index (SPI) to identify a specific SA.

### Security Association (SA)
A logical agreement between two IPSec peers that defines how communication will be protected.

#### Defines
- Encryption algorithm
- Authentication algorithm
- Cryptographic keys
- Key lifetime
- Security parameters

#### SA - Key Points
- One-way relationship between peers.
- Multiple SAs may exist between the same devices.
- Identified by an SPI value.
### [[AH]] (Authentication Header)
- Provides authentication and integrity for IP packets.
#### Provides
- Authentication
- Integrity
- Anti-replay protection
#### Does Not Provide
- Encryption
- Confidentiality

#### Security+ Note

- Rarely used in modern deployments because ESP can provide the same protections plus encryption.

### [[ESP]] (Encapsulating Security Payload)

Provides confidentiality through encryption and can also provide authentication and integrity.

#### Provides

- Encryption
- Authentication
- Integrity
- Anti-replay protection

#### Security+ Note

- ESP is the most commonly used IPSec security protocol.

### [[ISAKMP]]

Internet Security Association and Key Management Protocol (ISAKMP) provides a framework for establishing, negotiating, modifying, and deleting Security Associations.

#### Key Points

- Establishes SAs between IPSec peers.
- Defines negotiation procedures.
- Often works with [[IKE]].
- Commonly uses [[New Note Triage/Diffie-Hellman]] for secure key exchange.
- May use certificates and RSA-based authentication.

#### Relationship to IPSec

```
IPSec
  ↓
Security Association
  ↓
ISAKMP / IKE
  ↓
Diffie-Hellman Key Exchange
```

## XML Key Management

### [[XKMS]]

XML Key Management Specification (XKMS) is a framework for managing public keys in XML-based applications.

#### Key Points

- Simplifies PKI integration for XML applications.
- Supports public key registration.
- Supports public key distribution.
- Offloads complex PKI operations from client applications.

#### Common Uses

- Web services
- XML-based messaging systems

## Financial Industry Key Management

### [[ANSI X9.17]]

A financial industry standard that defines procedures for cryptographic key management.

#### Key Points

- Developed for banking and financial institutions.
- Focuses on symmetric key management.
- Commonly implemented in hardware encryption devices and financial systems.

#### Defines Procedures For

- Key generation
- Key distribution
- Key storage
- Key recovery
- Key lifecycle management
- Protection of key integrity

#### Security+ Note

- Less common in modern enterprise environments but remains important historically and in financial systems.

## Relationship Map

```
Key Management
│
├── Trust Models
│   ├── Web of Trust
│   └── PKI
│
├── IPSec
│   ├── Security Associations
│   ├── AH
│   ├── ESP
│   └── ISAKMP/IKE
│
├── XKMS
│   └── XML Public Key Management
│
└── ANSI X9.17
    └── Financial Key Management
```

## Related Concepts

- [[IPSec]]
- [[AH]]
- [[ESP]]
- [[ISAKMP]]
- [[IKE]]
- [[PKI]]
- [[Certificates]]
- [[Digital Signatures]]
- [[Self Encrypting Drives]]
- [[Key Management]]
# Attacks & Cryptanalysis

## ciphertext-only attack
you have some sample of ciphertext, but not plaintext or key
goal = find corresponding plain text to determnine how the mechanism works

## Known plaintext attack
you have a plaintext and ciphertext 
goal = determine the key
you can then use the key to crack future communications

## Chosen plaintext attack
WHY?
effort = determine the algorithm or key

HOW?
Choose the plaintext input, look at the output, try to determine the algorithm or key

## Chosen ciphertext attack
WHY? 
effort = determine the algorithm or key

HOW?
decrypt a chosen ciphertext into plaintext and try to deterine the algoritm or key

**ACCA - Adaptive Chosen Ciphertext Attack:**
decrypt a cipher-text, view results, then decrypt another cipher-text, chosen on the previous results


**The best way to protect against attacks on encryupted messages:**
take the time to select an computationally secure encryption algorithm so that the cost of cracking is enough of a deterrent.
Needs constant reassesment

## replay attack
recording and retransmitting of packets on the network
- attacker intercepts traffic
- replay legitimate authentication sequence to gain access to a system
- man in the middle
### countermeasures vs replay attacks:
Kerberos
nonces
timestamps

