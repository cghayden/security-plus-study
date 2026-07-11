

# what is a network topology
order and arrangement of the implements of a comm network
the topolgy determines which com methods, hardware may be used, and whether redundancy exists
# Types of devices
## hub - OSI Layer 1
consolidates or collects the wires and connections to consolidate connections
- dumb / passive hub - no logic or power
- punchdown block / punch panel
- no ndiscriminating / data collisions - wsate 40% or more of throughput 

- smart / active hub / concentrators/ repeaters
	- can strengthen signal
	- can give performance metrics
	- repeater - builds signal through a bit by bit process, no amp, it rebuilds the signal and "refreshes" it so to speak amelioriate degradation

## switch
layer 2
use MAC addresses to route trafffic
provide segmentation via hardware
### 4 main switch procedures:
learn ( source MAC )
forward - known dest. MAC
drop
flood - unknown port of dest MAC

reduction in throughput, blockages, redirection to malicious device... they are all noisy and eaier to detect
can use black/whitelist

## bridge
layer 2
combined smart hub repaeater and swtich
can connect 2 lans, but 2 lans only
can only route between networks
when a switch or router would be overkill
learn, forward and drop
the 2 networks must be using the same protocol
can connect different topologies and hardware
can use black/whitelist
- transparent bridges
	- devices are not aware of the switch
	- no config needed
- source routing bridges
	- uses discovery frame to find best possible path
	- can be faster once best routes are known

## brouter / bridging router
bridge + router
can work at layer 2 o 3

## gateway / protocol converter
connects 2 networks of dissimilar protocols
can function as a bridge
convert protocol of incoming o protocol of dest.

## router
Layer 3

IP

#  what differentiates Logical and physical topologies

physical
- bus
	- in line, single cable backbone
	- like old xmas lights, if one goes down, all the rest down the line go down
	- terminator at the end
	- don't go over 10 hosts
	- easie and least expensive to set up and expand or remove hostss
	- most common in small /home office
- ring
	- unidirectional:
		- token ring passed around the ring to give each host a chance to send packets
	- bidirectional 
		- 2 connections to each device
		- redundancy - token can go in either direction
		- ( 2 separate unidirectional rings )
		- host failure can kill both rings
- star topology
	- switch at center
	- more fault tolerant
- mesh topology
	- most redundant
	- full - all devices connected to all other devices
	- partial - onlhy high demand hosts get full connections 
- wireless

**logical**
connections and permissions, not arrangement
segmentation to separete concerns / keep employees on their own department domain
**segmentation aids in legal compliance by supporting lest privilege and separation of dities**

# Examples of Network Infrastructure and Related Security Concerns

**workgroup** - each computer is a peer or equal
- usually fewer than 10 computers

**SOHO**

**Client/Server Networks**

**Thin Client and Terminal Services**
pc - terminal to server hosted anywhere


**Remote Control, Remote Access, VPN**

**boundary network / DMZ** 
subnet on the edge of a LAN for isolation within, or as DMZ to the public internet
extranet subnet for third party interaction

**DMZ deployment**
1. screened subnet using a three-homed firewall
	1. firewall forks traffic to DMZ or LAN
2. N-tier deployment
	1. firewalls and DMZs in inline as front line filters


