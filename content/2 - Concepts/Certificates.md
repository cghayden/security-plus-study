SSL/TLS Certificates

Two primary purposes:
- **Identity (Authentication / Trust)** -
- **Public Key Distribution** to establish secure encrypted communication

X.509 Digital Certificate
X.509 is the standard format used by TLS/SSL, email certificates, code-signing certificates, client certificates, and many others.

[[CA]] - Certificate Authority
[[CSR]] - Certificate Signing Request
[[OCSP]] - **Online Certificate Status Protocol**
Self-Signed Certificate

## 1. Identity (Authentication)

The certificate says:
"I am `www.example.com`, and a trusted [[CA]] has verified that."

The browser checks:
- Is the certificate signed by a trusted [[CA]]?
- Does the domain name match?
- Is it expired?
- Has it been revoked? - [[OCSP]]

This helps prevent an attacker from impersonating the real server.
Without this function, an attacker could simply generate their own key pair and say:

"Trust me, I'm your bank."

## 2. Public Key Distribution

The certificate also contains the server's public key.

For example:
```
Subject: www.example.com
Public Key: <server public key>
Signature: <CA signature>
```

The browser needs the server's public key to perform the [[TLS]] handshake.

> *How does the browser obtain the server's public key securely?*

The certificate carries the public key, and the CA's signature assures the browser that the key really belongs to that server.

# How used

For every website / domain you visit, the server sends:

```
Website Certificate 
   ↓
Intermediate CA Certificate    
	↓
Root CA Certificate (or reference to it)
```

Then the browser checks:
"Can I build a chain of trust from this website's certificate back to one of my trusted root certificates?"

The trusted roots are stored locally on your computer, phone, browser, operating system, or Java trust store

Every HTTPS connection ultimately depends on a local trust store. The browser is not asking the website whether it should be trusted—it is asking its own list of trusted root certificates whether the website's certificate chain leads back to a trusted authority.

### Where do these trusted roots come from?

Operating systems ship with hundreds of trusted roots

# The Process
## Step 1: Generate a Key Pair

The server generates Private and Public Key 

## Step 2: Create a CSR using the public key

The CSR contains:
- Public key
- Domain name
- Organization information
- Other identifying information

## Step 3: Send the CSR to a CA
- Let's Encrypt
- DigiCert
- Sectigo
The CA verifies ownership of the domain (and sometimes the organization).

## Step 4: CA Issues a Certificate

If approved, CA Signs Certificate
The certificate contains:
- Your public key
- Domain name
- Expiration date
- CA's digital signature

Now browsers can trust it because they already trust the CA.

# Hierarchy
```
Digital Certificate  
└── X.509 Certificate  
├── Root Certificate ( CA ) 
├── Intermediate Certificate  
├── Server Certificate  
├── Client Certificate  
├── Code-Signing Certificate  
└── Self-Signed Certificate
```

# CA - Certificate Authority
CA vouches for the validity of the credential
CA org always start with a root certificate,
root cert = a certificate from an originally trusted CA  (from an OS or software manufacturer)

Root of Trust:
root CAs sign other CAs to create intermediate CAs, which then issue certificates commonly used
creates a linked chain of trust certificate chaining - root of trust

# Self-Signed Certificate

cryptography works exactly the same; what's missing is the external party vouching for the identity of the certificate holder.

# reading a certificate
```
openssl x509 -in certificate.crt -text -noout
```

# details and troubleshooting

### scenario a - browser invalid certificates
Issues may arise from how a certificate gets configured and how the client uses it, such as a mismatch between the certificate configured to use a Fully Qualified Domain Name, [[FQDN]] while the client is trying to connect via an IP address.  IN these cases, the client will have to conect using the FQDN

the error may appear... 
"198.134.5.6 uses an invalid security certificate. The certificate is only valid for the following names: comptia.org, www.comptia.org, etc."  
This is evidence that the domain has a cert, but users need to use the FQDN.

This is common because IP addresses for a domain may not be constant, and there may be many IPs that resolve to the FQDN.

## scenario b - problems with known valid certs
A client might be missing a root and Intermediary CA certificates.  

### How do you determine whether the client trusts the server certificate?

Suppose:
- Your web server certificate is valid
- The certificate chain is correctly configured
- Other clients connect successfully
- One client cannot connect

Then the next question is:

> Does that client trust the issuing CA?

**Troubleshooting**
1. View the server certificate chain
- `openssl s_client -connect example.com:443 -showcerts`
	- This shows:
		- Server certificate
		- Intermediate certificates
		- Root (sometimes)
		Look for:

```
Certificate chain
0 s:/CN=example.com
1 s:/CN=DigiCert TLS RSA SHA256 2020 CA1
2 s:/CN=DigiCert Global Root G2
```

2. Check the client's trusted roots
	1. Windows: `certmgr.msc`
	2. Linux: 
		- `/etc/ssl/certs
		- `trust list`
		- `openssl verify -CApath /etc/ssl/certs cert.pem`
	3. MacOS
		- Keychain Access --> System Roots

Some certs in the chain of trust may be missing on the client.
- Inspect the certificate for the site in the browser
- Compare to client machine certs to make sure the client has the certs installed that the remote domain shows.

## Correcting certs within private trust networks:
### Case 3: Internal / Corporate CA

This is extremely common in enterprises.
Example:

```
intranet.company.local    
↓
Company Intermediate CA    
↓
Company Root CA
```

Public computers won't trust this chain because the root is private.

The solution is usually:
- Deploy the root certificate through Group Policy
- Deploy via MDM
- Deploy via configuration management tools
After deployment, all company-managed devices trust certificates issued by that CA.

# related concepts

[[CA]]
[[Certificate Signing Request]]  
[[CSR]]
[[Root Certificate]]  
[[Intermediate Certificate]]  
[[OCSP]]  
[[CRL]] 
[[PKI]]