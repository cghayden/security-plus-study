
# OSI Model
# 2 Main types of Networks
WAN and LAN

## WAN Wide Area Networks

**Routers**
2 types of router placement
Border Router - faces public WAN
Internal Router - separates internal networks
Security:
- Nat
- packet filtering

## LAN Local Area Networks
connected with hubs and switches
devices on same LAN do not usually protect themselves from each other

### VLAN - Virtual LAN
logical network within LAN, a network segment without physical sepatation
can isolate groups of devices via configuration on the switch or router

# Network Security Risks
Zero trust - no user or device is implicitly trusted

## 3 main categories of network security risk:

**Reconnaissance**
gathering information about a network
- IP addresses
- types of firewalls and other security controls
- remote access procedures
- Operating Systems
- Weaknesses
*Controls:*
block ping requests
configure to provide as little information as possible

**Eavesdropping**
*Controls:*
- limit physical access to devices and cables
- use switched networks
- encryption

**DoS**
- flood the network
- disable a single fault point
*Controls:*
	detect, block, bandwidth
	
# Basic Network Security Defense Tools
## **Firewalls**
rule based management.  what can go in/out
ACLs
specific protocols and ports and hosts
- flood guard - limit bandwidth
- loop protection - disallow unending loops
- network segmentation - prevent cross-traffic
- inspect, detect, log, allow, block, proxy

**Firewall Types**
- basic traffic filters - host, port, protocol, ACL
- Packet Filter - per packet
- Stateful Inspection - only checks start of a session, and allows that communication to continue or not after that without checkog each packet
- Application Proxy - act as a proxy and open a separate session to broker the connection - can access data and getmore fine grained inspection

**Firewall Deployment Techniques**
3 most common
- **Border 
	- most basic
	- behind router on LAN side
	- packet filters and stateful inspection
	- good when company has no internet facing services

- **DMZ, screened subnet firewalls**
	- behind router on LAN side, in front of DMZ and LAN
	- allows for  services that need public facing access (DMZ) to be separated from LAN in the DMZ, on its own network

- **multilayered firewalls**
	- border firewall then several others for subnetted networks

Modern Firewalls can be Unified Threat Management Devices UTM's that have more than just firewall capabilities:
- URL filtering
- Content Inspection
- Malware Inspection
- ( May slow down a network )
- load balancing

# Access and Communication Security
## Virtual Private Networks
provides encrypted tunnel for traffic

VPNs require gateway equipment with high processing power to handle the encryption.  this can be offloaded to a dedicated VPN concentrator rather than having the router or firewall terminate the VPN and have to do the processing

security on remote device is important

TLS  
├ Encrypts application traffic  
IPSec  
├ Creates secure tunnels/VPNs  
SD-WAN  
├ Intelligently routes WAN traffic  
[[SASE]]  
└─ Combines SD-WAN + cloud security services

major VPN technologies today:
- **PPTP Point to Point Tunneling Protocol**
	- supported by most OS's
- **SSL / TLS **
	- encrypts web traffic
	- Application Layer - software on the web browser 
	- HTTPS
- **SSTP - Secure Socket Tunneling**
	- Windows only
	- routes traffic over SSL
- **IPSec - Internet Protocol Security**
	- Layer 3 (Network)
	- many traditional site to site and remote access VPNs use it
	- Encryption
	- Authentication
	- Integrity
	- **Protocols**:
		- [[AH]] - Authentication Header
			- Authentication, Integrity, NO ENCRYPTION
		- ESP - Encapsulating Security Payload - *Modern*
			- Authentication, Integrity, Encryption
	- **Modes**
		- Transport Mode
			- Encrypts only the payload
			- Host to host
			- `[IP Header][Encrypted Payload]`
		- Tunnel
			- Most common for VPNs
			- Encrypts the entire original packet
			- `[New Header][Encrypted Original Packet]`
	- not popular because it required 3rd party software
	- built into many routers and firewalls
- **OpenVPN **
	- open source
	- SSL - TLS for a preshared key exchange process and sets up a tunnel
	- TCP and UDP options

## Network Access Control NAC
- enable more security requirements for connections
perform 2 major tasks:
	- Authentication
		- [[Security+/New Note Triage/EAP]] - Extensible Authentication Protocol
	- Posture checking - checks config of a user's device to ensure that it meets security standards
		- up to date antivirus
		- host firewall enabled
		- OS checks - updated, etc.
	- can block or route to a quarantine network
wired or wireless

**Extensible Authentication Protocol**
defines transport of keys and credentials used by other protocols
**variations: page 155**
EAP-FAST - uses secure tunnel
EAP-TLS 
EAP-TTLS - uses a TLS tunnel
PEAP - extra secure TLS tunnel

Exam Review:

## Voice and Video in an IP Network
- SIP - Session Initiation Protocol
- all normal security measures , plus:
	- should use a separate network or VLAN
	- require encryption with SRTP - Secure Real Time Protocol
## Exam review - Secure communication/access
#### Virtual private network (VPN)
#### Tunneling
- Transport Layer Security  (TLS)
- Internet protocol security (IPSec)

#### Software-defined wide area network (SD-WAN)
[[SD-WAN]]
#### Secure access service edge (SASE)
[[SASE]]

# Wireless Networks

Wireless Access Points - WAP

Security Guidelines:
- Encryption
- disable SSID broadcasting
- MAC address filtering
- strong authentication

## Wireless Security

### 802.11
11 Mbps 802.11b
780Mbps 802.11ac
100 Gbps 802.11ay

#### 802.11 Encryption

usually no encryption by default

**WEP** -Wireless Equivalent Privacy
not secure

**WPA** Wireless Protected Access
WPA2, WPA3

**enable MAC filtering** to screen out unrecognized MAC addresses
**place a firewall between the wireless LAN and the rest of the network**

## VPN over wireless
use a guest VPN and an internal VPN

## encryption
**WEP - Wired Equivalent Privacy** - weak - RC4 encryption algorithm
- worse than no encryption at all because of false sense of security

 IEEE 802.11i standard - to address WEP weakness

**CCMP - Counter Mode Cipher Block Chaining Message Authentication Code Protocol**
- uses Counter Mode of AES
**WPA - WiFi Protected Access**
- AES
**WPA2** - 2004
**WPA3** - 2018 - mandatory for ne WiFi device certifications from WiFi Alliance
- enterprise mode - AES-256 in GCM Mode
- personal mode - AES-128 in CCM Mode

**RADIUS** - Remote Authentication Dial-In User Service
- manages all authentications
- can have usernames and passewords for each user to get onto a network
**DIAMETER** - Updated RADIUS
- better for mobility  and roaming
- TCP or SCTP (Stream Control Tranmission Protocol)

**Additional Security controls:**
Antennae Placement
Power level
Captive Portals - a webpage to handle logins
Physical Site Surveys