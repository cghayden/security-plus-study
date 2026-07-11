**Transport Layer Security**

Operates at the Application Layer
doesn’t encrypt the entire IP packet.

| Protocol | Status                      |
| -------- | --------------------------- |
| SSL 2.0  | Broken, obsolete            |
| SSL 3.0  | Broken, obsolete            |
| TLS 1.0  | Deprecated                  |
| TLS 1.1  | Deprecated                  |
| TLS 1.2  | Secure and widely used      |
| TLS 1.3  | Most secure current version |

Typical modern TLS 1.3 choices:

```
TLS_AES_256_GCM_SHA384
TLS_AES_128_GCM_SHA256
TLS_CHACHA20_POLY1305_SHA256
```