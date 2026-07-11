- birthday attacks - cyrptographic
	- math exploit based on the birthday problem in probability theory
	- used to crack one way hashes
- brute force password attacks
- credential harvesting and stuffing
	- use leaked credentials to brute force logins
- dictionary password attacks
	- based on bad passwords
- IP address spoofing
	- fake an ip address to appear trusted
	- ARP poisoning - intercept ARP requests and send fabricated IP address to pose as a host
	- xmas attack - set all TCP header bits to one to confuse router
- hijacking 
	- take control of one end of a session and pose as legitimate host
		- first monitor traffic, then learn how to masquerade as one of the hosts
	- man in the middle - pose as both ends of a conversation
	- browser or URL hijacking - fake pages that mimic real ones
- replay attacks
	- capturing data packets and retransmitting them
	- capture and resend authentication communications and reuse
	-  interception and retransmission of a valid data transmission
- man in the middle
	- gain access as a hop in the transmission chain, but keep the connection alive
	- web spoofing
	- act as server to client, and client to server
	- On - path
- masquerading
	- replay / man in the middle, hijacking, spoofing
- eavesdropping, sniffing
	- set to promiscuous mode and record all packets that pass by
- social engineering
- phreaking
	- exploit the telephone system
- phishing
	- send out tons of fake emails or texts (Smishing)  and see who takes the bait
	- spear phishing is more targeted
	- anti phishing working group APWG
- pharming / DNS poisoning
	- corrupted DNS servers that point to wrong site
- amplified
	- techniques that result in a high volume of traffic... DOS, DDOS
- DNS attack
	- manipulation of DNS entries to redirect traffic to malicious sites. While it is a severe threat, it does not include the direct interception or modification of ongoing communications.

## on-path
on-path attack involves an attacker secretly relaying and possibly altering the communication between two parties.
## threat types
### disclosure threats.  ( vs Confidentiality )
when private or confidential information is accessed while it is in transit

packet sniffers
lost devices

techniques used:
sabotage
espionage

### alteration threats ( vs Integrity )
- violation of information integrity
- while data is stored, or in transit
- malicious or accidental
- modifications to configurations
	- change management systems to monitor and log these changes

### denial or destruction threats ( vs Availability )
- make assets unavailable / destruction
- DoS, DDOS, 
- Smurf attack
	- a DDoS attack involving an attacker broadcasting large amounts of Internet Control Message Protocol (ICMP) echo request packets with the victim's IP address to a network.