**Network Access Control**

> NAC decides whether a device is allowed onto the network, and if so, how much access it should receive.

Think of NAC as a security guard at the network entrance.

Before a device gets network access, NAC asks:
- Who are you?
- What device are you using?
- Is it compliant with company policy?
- What level of access should you receive?
- What VLAN do I assign you to (dynamic VLAN)

Common checks include:
### User Identity
Who is logging in?
- Employee, Contractor, Guest, Administrator
Often uses:
- Active Directory, LDAP, RADIUS, 802.1X
### Device Identity
What is connecting?
- Corporate laptop
- Personal laptop
- Smartphone
- Printer
- IoT device
### Compliance Status
Is the device healthy?
Examples:
- Antivirus installed?
- Antivirus updated?
- Disk encrypted?
- OS patched?
- Firewall enabled?
- EDR agent running?

# Agent-Based NAC

An agent-based NAC installs software on the endpoint.

# Agentless NAC
Agentless NAC does not install software on endpoints.
Instead, it gathers information indirectly.
Methods include:
- Active scans
- SNMP
- DHCP fingerprints
- MAC addresses
- Passive traffic monitoring
- AD lookups