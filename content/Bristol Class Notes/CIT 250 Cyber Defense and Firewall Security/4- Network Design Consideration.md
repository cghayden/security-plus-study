# Network Design and Defense in Depth
avoid single points of failure
divide and conquer


# Securing and Controlling Communication Pathways

ACLs
Encryption
Physical Access Mgmt
Traffic and Trend analysis - info inferred from eavesdropping
Filtering
	Covert Channels
		timing based
		storage based
		use IDS and IPS
		auditing traffic
	internal only, external only, and border crossing traffic require different types of analysis
	zero-trust of all traffic
	
# IDS and IPS
## host based
## network based

## unfiltered - before firewall
- can be too much data, and lead to packer loss,  but more info on what is coming at you
## screened / filtered
- after firewall
# Hardening Systems
reduced attack surface
remove or disable unneccessary functions, ports, apps, etc
add protections 
- passwords, encryptions, lockouts, warning banners, updates to OS, hardware, software, firmware, drivers, antivirus, configure logging, sync clocks across network, run vuln scans, backup, disable guest accounts, rename admin account, disable root user login, ( sudo or su only ),
# Equipment Selection
## Device Security considerations
- removable case
- portability
- rack mountable / lockable
- removable media
- BIOS / firmware flashing
- Remote conection
- Plaintext protocols
- easy access mgmt via console port or interface
- reset to default buttons? -no or disable them
- location ( prevent shoulder surfing or cmaeras)
- heat production and environmental concerns
- electricity consumption
# AAA

# Communication Encryption

# Hosts: Local-Only or Remote and Mobile
NAC - Network access control - quarantines devices until they have installed all necessary patches and updates
# Redundancy
RAID  - protect vs. drive failure
know MTBF

**UPS - Uniterruptable Power Supply**
can provde power, graceful shutdown, surge protection,
# Endpoint Security
## Every host needs:
- antivirus and malware scanners
- host firewall
- secured browsers, email clients, file transfer and chat
- password protected screen saver with wuto timeout
- ability to encrypt network comms
- ability to encrypt storage devices
- auditing of all user activity
- integrity checking system that monitors fo r unauthorized file changes using hash value comparison
- configuration integrity management that either alerts when config changes are made or can lock down configs
- subject to NAC
- block unecessary port and functions

## BYOD policies
## servers
- protection vs downtime
- duplicates - only one is serving, but all are in sync and online
- clustering - in sync and sharing server loads
- strong MFA
- physical security

## routers
- physically inaccesible to non-admins
- perhaps not allow in-network access?
	- TACACS+ = direct connection only
- all mgmt and router to router comms encrypted 
- PASSWORDS: Cisco IOS password 7 hashing uses a weak reversible algo and can be easily cracked.  is still in use today.
**Router Config:**
- block all directed IP broadcasts
- drop all packets from internet using RFC 1918 source address or any other internal address
- Disable TCP and UDP small services of echo, chargen, discard and daytime
- enable banner messages

## switches
similar to router security
- physical access
- some can watch for MAC spoofing and ARP flooding
- use VLANs to isolate traffic
- monitor all traffic traversing the switch
	- use the audit, mirror, or IDS port
- disable unused ports

## firewalls and proxies
- physical access protection
- drop all packets address directly to the firewall

# Risk Assessment and Mgmt
1. AV overall value of asset?
2. EF exposure factor = threats to the asset?
3. SLE - single loss expectancy? AV x EF
4. ARO - annualized Risk of Occurrence on each threat
5. ALE - Annualized Loss Expectancy - per threat per year, ALE = SLE x ARO.  **an ALE value for each asset - threat pair**
6. sort by ALE.  highest = biggest risk
7. determine countermeasures
8. new ARO (reduced) factoring in countermeasure
9. new ALE factoring in new ARO for each asset-threat-countermeasure triplet
10. cost-benefit analysis on each triplet
	1. original ALE - new ALE = cost of the countermeasure per year
11. sort each triplet by potential const/benefit to find best countermeasure to use for each asset-threat
# What Are Zones of Risk?
most networks have 2-4 zones of risk that should be separated by a firewall
- LAN - lowest risk, highest trust
- extranet
- DMZ
- Internet - high risk, low trust

Security policies should define these zones and dictate the security requirement for each
