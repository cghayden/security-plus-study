**Domain Keys Identified Mail**

[More details on DKIM and Anti-Spam](obsidian://open?vault=CyberSecurity&file=Manuals%20Docs%2FDNS%2FAnti-Spam%20prevention%20and%20detection)


DKIM leverages encryption to enable email verification by allowing the sender to sign emails using a digital signature

"Has this email been altered, and was it signed by the domain owner?"

There are two main aspects of DKIM: 
- DKIM record, which is stored in the DNS records for the domain, 
- DKIM header, which is attached to all emails from the domain.

DKIM uses digital signature schemes based on public key cryptography to authenticate where an email came from, that it actually came from a server that sends emails from that domain. A pair of cryptographic keys are used: a private key for the sender to sign messages, and a public key for the receiver to verify signatures. A receiver cannot use the public key to sign messages, and vice versa.

The email provider generates the public key and private key. They give the public key to the domain owner, who stores the public key in a publicly available DNS record — the DKIM record.

All emails sent from that domain include a DKIM header, which contains a section of data that is signed with the private key: this is called a "digital signature." An email server can check the DKIM DNS record, obtain the public key, and use the public key to verify the digital signature.

This process also ensures that the email has not been changed in transit. The digital signature will not be verified if email headers or the email body have been altered — like a tamper-proof seal on a canister of medicine.
### How It Works
The sender:
1. Creates a hash of important email fields.
2. Encrypts that hash with a private key.
3. Adds the signature to the email header.

Example:

```
DKIM-Signature:v=1;d=company.com;s=selector1;...
```

The receiving server:
1. Retrieves the public key from DNS.
2. Verifies the signature.
3. Confirms the message wasn't modified.

### Strengths
- Verifies message integrity
- Survives forwarding better than [[SPF]]
- Uses public-key cryptography

### Weaknesses
- Doesn't tell the receiver what to do if validation fails
- Requires key management