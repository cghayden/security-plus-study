# What is a firewall

can focus on: (usually only 1, )
- **header** - most common
- payload
- session
- circuit

firewall is the physical embodiment of security policy
no other device is as directly involved in allowing or denying traffic

match allow rule - pass,
match deny rule - drop,
match no rule - drop

deny by default / allow by exception
all rules on a firewall are exception

- some exception rules define what you allow
- some exception rules define what you deny
- final rule - anything not matching a rule is denied by default

if firewall fails, it enters deny all mode - fail-safe fail-secure

**good places for firewall**
gateways and chokepoints
front of load balancers (public side)
behind load balancers ( data center side )
in the load balancer
on each host
between subnets
![[Screenshot 2025-06-24 at 3.42.23 PM.png]]
**extras**
transparent proxy - often between firewall and web sever

- after firewall, buffer for the server, can handle or divert some server traffic

firewalls can also direct traffic

## what firewalls cannot do

**authentication**

- usually on domain controller or other dedicated auth server or service
  - 802.1x public key infrastructure

**is not a remote access server**

**cannot unencypt traffic**

- can filter on header using transport mode encryption
- cannot filter header using tunnel mode encryption
- **if all traffic content needs to be examined, position the firewall after encryption is removed from traffic**
- e-commerce firewalls may be able to act as the endpoint of a SSL or TLS tunnel from a client. this allows firewall to act before the web server gets the traffic
- hackers may use encryption to disguise traffic, or create unauthorized tunnels to evade firewalls. in this case, firewall may need to block encrypted transmission initiated by clients

**cannot scan code**

**not  an IDS**

# Why do you need a firewall?

"Most systems are detected, scanned, and probed within minutes of obtaining a public IP address" -- botnets and zombies
"It is technical suicide to connect your system to the internet before installing afirewall, as well as all updates to all apps and OS"

filter internal cross traffic, not just from the public,

- unrestricted internal traffic is a security risk and is ill-performant
  filter exiting traffic, especially on a host - the biggest threat is the human user / one compromised host

- as a general filter
- or as a one-way sieve, allowing responses, blocking unititiated comms
- can allow for port forwarding
  (reverse proxy, "punching a hole through the firewall")

- can provide NAT

- log all and more details on irregular traffic

# How firewalls work and what firewalls do

## bump-in-the-wire

hardware firewall
firewalls operate on a **bastion host** basis... out front to take the brunt of attacks. also called **sacrificial host**

## bump-in-the-stack

software firewall
usually on a host
if compromised, it usually disconnects the system from the netwrok as a fail-safe
like a dead-man switch

## Rules:

packet inspections
state management,
stateful inspection,
content filtering - domain name, URL, filename, file extensions, keywords
encryption
## proxy firewall

perform intermediary functions before going to the server
- hides identity of endpoints

# Types of Firewalls

2 traditional groupings: personal and commercial

personal - single system or SOHO, easy use

commercial
medium to large network
mostly UNIX like CLI

other distinctions:
hardware or software

hardware
(appliance firewall)
standalone firewall device with only the software it needs
no additional software or hardware needed
more features

software
(host firewall)
application installed on a host
depends on the host OS
depends on host hardening
competes for resources among other processes

end up with 4 options:
**personal software**
single, SOHO, client/server, free or cheap

**personal hardware**
in modems, routers, or repurposed devices

**commercial software**
more $, usally part of overal security setup, NAC
can be accessed by a terminal

**commercial hardware**
complex large scale, DMZ, require specialized training

free vs paid

open source vs commercial

commercial applications should avoid integrated device function and go with one hardware/software per purpose to avoid single point of failure and ease troubleshooting and configuration

screening routers can provide basic firewall services

# Individual and SOHO firewall opotions

usually do not face active threats

simple and inexpensive fireals are usually enough to protect against most passive threats

native firewalls of the OS are usually good
Windows Firewall / Windows Defender Firewall

Linux - no native,.... PF, Netfilter, Vyatta

ISP routers and modem firewalls, and WAP

OS and ISP firewalls are usually enough for home & SOHO

### Converting a home router into a firewall

- change default admin creds
- change default IP address range from 192.168.1.x (hard code your own netwrok)
- turn off DHCP or set a max device limit
- turn off ports you don't need, inbound and outbound
- ports to keep open:
  25 - SMTP
  53 - DNS
  80 - http
  110 - POP
  443 - https
  465 - SMTP POP (gmail)
  995 - SMTP POP (gmail)
  1024-1035 - download ports ... # of ports for #. of systems

  - maybe:
    2083 - cPanel to access externally hosted site
    11371 - looking up PGP keys

  higher ports will be used by apps or specialty - can open them as needed, but at work, usually not

  do not accept connections that originate from outside your firewall
 ( if not able to, use port forwarding... forward to a non-existent port (honeypot or unused local IP address))

  ### Ports to consider forwarding
  - 20/21 ftp data nd ftp
    safer alts for file transfers are:
    22 - sftp
    990 - ftps
  - 23 - telnet
  - 53 - DNS prevent external DNS cache poisoning
  - 80 ( and don't run a webserver from behind your firewall)
  - 81,82 - overflow for port 80
  - 137,138,139 - NetBIOS - provides access into Windows
  - 443 ( and dont run a webserver from behind your firewall)
  - 445 - NetBIOS, Windows 2000 and later
  - 3074 - XBox game port

**free shieldsUP port scanning tool:**
http://www.grc.com

- My Mac Machine Name = **pool-70-20-16-239.bstnma.fios.verizon.net**

# Uses for Host Software Firewalls

- 3rd party
  good for server systems as a supplement to hardware firewall
- don't use 2 software firewalls on the same host
- con combine with VPN traffic

- use with Windows ICS Internet Connection Sharing service

## software firewall products

- Checkpoint zone alarm
- Comodo
- eConceal
- Jetico Personal
- Lavasoft Personal
- TinyWall
- GlassWire

## security suites with firewalls:
- AVG Security Suite
- Computer Associates Internet Security
- F-Secure
- McAfee Personal Firewal Plus
- Avast Security Suite
- Microsoft Security Essentials
- Norton Internet Security and Norton 360
- MalwareBytes Internet Security
- Trend Micro Internet Security
- Webroot Internet Security Essentials

## Windows 10 Host Software Firewall
good for most SOHO

## Linux host software firewalls
- IPFire
- pfSense
- IPtables or Netfilter
- Untangle NG
- UFW
- VyOS
- Smoothwall

# Uses for Commercial Software Network Firewalls

Check Point
Cisco Next-Generation Firewall Virtual NGFv and Adaptive Security Virtual Appliance (ASAv)
Fortinet FortiGate - VM
Huawei
SonicWall

# Uses for Hardware / Appliance Firewalls
Barracuda
Cisco Meraki
Fortinet
Juniper
Linksys
NetGear
SonicWall

don't skimp on throughput

need remote and bulk config ability

## alternative appliance firewall OSs
DD_WRT
Open WRT
Tomato


# Next Generation Firewalls

# Virtual Firewalls

# Dual-Homed and Triple-Homed Firewalls
dual homed - two interfaces

triple-homed - 3 interfaces

keeps subnet separate

if software with multiple interfaces, must disable router function of TCP IP forwarding
IP forwarding may bypass filtering

# Ingress and Egress Filtering
help to eliminate spoofing
rules inspecting sources to make sure they are what and where they should be

# Types of Filtering
## Static Packet Filtering - first line of defense
most common
looks at header, mostly Layer 3
fastmust define and tune the rule set
first-match order, be careful of too many rules
complext comms may be hard to write rules for
**may allow subsequent packets of a fragmented packet to pass, even if first packet is blocked ... could lead to a DoS on destination waiting for a lead packet that never arrives**

## Stateful Inspection and Dynamic Packet Filtering
a state is a session of communication
- often based on SYN/ACK tracking
- keep track in a state table in memory
watches for packets that do not belong to authorized sessions
allows for simpler rule sets
	- allow outbound connection and automatically the return traffic

stateful inspection addresses the issue of complex malicious traffic
determines whether a current packet is part of an existing session,

can be fooled via header manipulation
**UDP and ICMP are stateless**
	firewall uses dest and source, puts in state table with timeouts

## NAT is common feature of firewalls

## Application Proxy/firewall/gateway
packet filter for an application
can inspect traffic at any layer, including payload
between client and server
can cache

## circuit proxy / firewall
focuses on initial setup of session or circuit
layers 3-5
between client and server 
very static - whitelist
prevents a direct connection between client and server
once a session is allowed, no further inspection takes place

## content filtering

# Selecting the right firewall
base on written security policy - don't fly blind

consider:
independent assurances 
privilege control
authentication
audit capabilities
budget
open - source?
configurability

minimums:
flexibility
performance
scalability

with integrated features consider:
ease of use
customer support

## general guideline:
speed flexibility and simplicity? 
- packet filtering
- stateful inspection
real time apps and high bandwidth?
- application specific
strong auth?
- app gateway firewall
- app specific proxy
detailed logging?
- app proxy firewall
customization
- dedicated app specific proxy fiewall
- atateful inspection firewall
stopping internal attacks?
- dedicated app specific proxy firewall
- personal host firewall

# Buy or Build?

