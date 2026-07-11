LDAP stands for **Lightweight Directory Access Protocol**. It is an open, vendor-neutral software protocol used by applications to locate, access, and manage user identities, access credentials, and device information over a network. [1](https://www.fortinet.com/resources/cyberglossary/ldap-authentication)

Think of it as the language an app uses to query a digital phonebook

LDAPS - LDAP Secure - uses [[TLS]] to encrypt transmissions

**How it works:**

The 'Translator'
LDAP is strictly the communication _protocol_—not the database itself. It dictates how apps (like email, VPNs, or internal portals) should ask for and retrieve directory information

The Directory
It is paired with a backend directory service (like Microsoft Active Directory or [OpenLDAP](https://www.openldap.org/)) which acts as the database storing the usernames, passwords, and permissions

Authentication
When a user logs in, the application sends an LDAP "bind" request to the directory. The directory verifies the credentials and returns a pass or fail response


Common Use Cases

- **Single Sign-On (SSO):** Allows users to log in with one set of credentials to access dozens of different on-premises applications and network resources
- **Centralized Management:** IT administrators can add, edit, or disable an employee’s access from one central directory rather than updating hundreds of individual applications
- **Address Books:** Applications use LDAP to quickly search an organization's employee directory for email addresses, phone numbers, or printer mappings

# syntax
cn =  common name
ou = organizational unit 
dc = domain component

# Ports
389 - TCP - LDAP
636 - TCP - LDAPS

# Security+ Exam Clues

If you see:
- A company wants a centralized repository for users and groups.
- A service needs to query user account information.

Think:
**LDAP / Active Directory**