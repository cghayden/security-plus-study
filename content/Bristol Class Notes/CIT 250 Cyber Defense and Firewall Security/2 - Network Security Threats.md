# Hacking Process

Recon --> Scanning --> Enumeration --> Attack --> attack activites / fallback attack --> cover tracks


## Recon
OSINT
old sites on archive.org
research the people
location recon
**check job postings**
insider info leak sites
press articles
press releases
newsgroups, chats, forums, blogs
check financial records and filings
review any court cases
search for patents

## Scanning
confirm and check out things found in recon

aim to discover live and active systems

wardialing
wardriving
ping sweeps
port scasnning

## Enumeration
discovery and listing of attack targets

OS identification
application identification

Banner grabbing - getting info from open ports

search for and evaluate any vulns

# Common IT Infrastructure Threats

Hardware failure
be aware of MTTF

temperature and Chip Creep

Static Electricity Discharge

IEMI - Intentional ElectroMagnetic Interference

# Organization's Growth
Manage organizational growth so you can have planned upgrades and improvements, not forced ones

always plan to be at around 60-80% utilization of capacity to avoid bottlenecks that will cause a slowdown in growth and functionality

# Hijack, MitM, and Replay attacks
**hijack** - use sniffer to learn about a session, then masquerades as one of the hosts,... kick one off the connection and step in 
eavesdrop to get addresses, sequencing numbers, 

**replay** - capture then reuse authentication packets
- fight this by using challenge-response shared key cryptography
- or use timestamp in the auth exchange unique to that sessoin

Man in the middle
client tricked into initiating a session with attacker, attacker poses as a "proxy" to the intended server

how MitM?
ARP spoofing
MAC spoofing
DNS poisoning
DNS spoofing
ICMP redirect
Proxy manipulation
Rogue/false DHCP
rogue access point

ID/PS monitor for abnormal traffic to help prevent MitM
# insertion attacks
- SQL
- XSS
- IDS insertion - trick the IDS with manioulated packet patterns
	- if a known attack signature is packets ABCD, attacker might send packets ABXCYD, where X and Y alone are known to be rejected , but AB X is not, X is dropped, and likewise Y, leaving ABCD, the payload

# Rogue Devices Insertion
most common = fake WAP
a smartphone can mimic a WAP

# Fragmentation Attacks

# Buffer Overflows

# Covert Channels

2 main forms:
timing
storage

## Timing covert channel: 
conveys info through timed and synchronized activities
- morse code
- manipulating fan speed so high and low pitches create a binary transmission
- throttling bandwidth so utilization below 60% = 0, and above = 1.  only good for smaller communications

## Storage covert channel
via unseen or undiscovered storage locations
- ADS, alternate data streams of NTFS :: https://chatgpt.com/share/684ad58a-5dbc-8006-9cf6-e4859ea5890c
- using the unpartitioned space of a hard drive to store data written via a hex editor
- using a firmware flash memory onboard chip to store data
- using the slack space of a hard drive to store data
	- leftover cluster space on each file
	- https://chatgpt.com/share/684adbd2-bb04-8006-a125-50c3815b013c

Best defense vs covert channels = ID/PS


# Web Server Deployment risks
Reverse proxy - weakest
- uses NAT mapping

# Network and Resource Availability Threats
DoS
- flaw exploitations
- traffic generation
	- must filter traffic ... upstream filtering is more effective 
	- upstream filtering is filtered before it enters the network, at ISP or hosting provider

DDoS
- IRC is common way the bots communicate to C2
- Storm, Conficker

defense:
against being a bot: normal precautions vs. infiltration
against an attack:  honeypots, traffic filters, DDoS mitigator