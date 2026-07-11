**Security Assertion Markup Language**

for authn/z data
it is a data format specification.
depends on security tokens from a trusted central authority
allows seamless access to authorized resources, 
integrates with LDAP for user management, 
ensures data protection

- SAML is an  XML based protocol that enables secure SSO across applications.  and distributed systems
- to provide seamless access and data protection.
- used for **Single Sign-On (SSO)** between an Identity Provider and a Service Provider.
- SAML is SSO for Web apps and Cloud Services
- SAML packages and communicates security credentials
- able to integrate with [[LDAP]]

SAML enables secure SSO across various applications by exchanging authentication and authorization data between parties through an extensible markup language (XML)-based protocol.

"I already verified who this user is. Trust me."

the *Identity Provider*  - [[IdP]] - authenticates the user
IdP authenticates the user to the SP, Service Provider

You visit a Service Provider, SP
the SP asks the IdP for authentication
The IdP creates a SAML assertion for the user, and sends to assertion back to the Service Provider

SAML assertion is digitally signed by the IdP

**vs [[OAuth]]**: 
SAML is who, not what