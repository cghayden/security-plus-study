balance between risk and costs of risk management
different risk tolerances

Goal - critical business functions can continue to operate in the face of obstacles or interruptions

2 principles:
**Don't spend more to protect as asset than it is worth**
- understanding the true imoact is difficult
	- recovery, consumer confidence, long term damage from loss of IP, etc
**Every countermeasure requires resources to implement and should be aligned with a specific risk**
- a countermeasure than doesn't mitigate a specfic risk is a solution seeking a problem

1st step in managing risk is knowing the risks
1 - **BIA - Business Impact Analysis**
- identify most important business functions and how risks could impact each one
2 - **BCP - Business Continuity Plan** create a plan ensure operations in the face of a realized risk(s)

Planning for disruption is part of your role

3- **DRP - Disaster Recovery Plan**
get availability back
recover lost or damaged data

NIST SP 800 series of security standards practices
https://csrc.nist.gov/publications/sp

# Terminology
Risk 
- likelihood that something bad will happen
- extent of damage determines the level of risk
- can be positive or negative results - plan for both
Threat
- the bad thing that might happen
Vulnerability
- any exposure that could allow a threat to be realized
- weakness,
- side effects
Impact
- the effect - the amount of risk or harm caused by a threat or vuln. that is exploited by a perpetrator
Event
- when a threat is realized
- a measurable occurrence that has an impact on the business
Incident
- any event that violates or threatens to violate a company's security policy and justifies a countermeasure
Controls, safeguards, and counter measures
- controls - action taken to limit, deter,  or constrain behavior includes safeguards and countermeasures
- safeguard - address gaps or weaknesses in controls
- countermeasure - mitigate or address a specific threat

## elements of Risk
- Assets
- vulnerabilities
- threats
insider attacks - 20% - 30% of reported attacks, and are usually worse

purpose of risk management - ID possible problems before they occur - 
Identify risks
- before they lead to an incident
- in time to enable a plan and implement controls
- an ongoing process
- GOAL =  managment, not reaction

# risk management process

![[Screenshot 2025-05-16 at 1.48.40 PM.png]]

## Identify Risks
- brainstorm
- Surveys
- interviews
- working groups
- checklists
- historical information

use as many as possible and get as many perspectives as possible

result is a **risk register**
![[Screenshot 2025-05-16 at 1.52.51 PM.png]]

description
expected impact
probability
steps to mitigate / prevent
steps to take if it occurs
rank of the risk

## Assess and Prioritize
"What does the risk mean to the company?"
( vs. what it means to the IT systems)

2 assessment approaches:

### Quantitative Risk Analysis
- risks in financial terms
- can be difficult to measure impact on the future
- hard data
- more objective

IMPACT = a certain amount, not a percentage, the potential loss incurred if a risk event occurs. The financial loss that could result from the risk event represents the impact of that event.

1st - AV : calculate asset value
- hard value, and loss of productivity, reputation
2nd - EF : Calculate exposure factor (EF) a PERCENTAGE
- % of the asset value that would be lost
3rd - SLE : calculate single loss expectancy (SLE) using asset value and EF
- SLE = AV * EF
4th - how often is a loss likely to occur?  ( per year )
- ARO - Annualized Rate of Occurrence ( risk likelihood )
- 1 = once per year
5th - determine annualized loss expectancy ALE
- ALE = SLE * ARO 

 SLE = AV x EF
- ALE = SLE x ARO

All of this helps determine how much should be spent on controls and countermeasures

### Qualitative Risk Analysis
- ranked by a rating, not dollars
- understand severity and probability
- understand side effects across departments
- simpler to conduct
- soft data
- more subjective
**Measured by two scales**:
Probability
Impact

![[Screenshot 2025-05-16 at 2.16.16 PM.png]]

## plan a risk response strategy

For Negative Risks:
- Reduce
	- controls
- Transfer
	- insurance
	- contractors
- Accept
- Avoid
	- don't do what opens up that risk

For Positive Risks:
- exploit
	- take advantage
- Share
	- use a third party to help capitalize / exploit
- Enhance
	- work to increase a positive risk probability
- Accept

## acceptable range of Risk / residual risk
risk - mitigating controls = residual risk
want to get residual risk down into the range of acceptable risk
must be prepared to accept the cost of residual risk

## Implement Risk Response Plan

## Security controls
- the control environment sets the tone
- "control consciousness"
- discipline, structure
- integrity
- ethics
- competency
- respect for the company

### Categories of security controls
Managerial
Operational
Technical
Physical

**administrative / managerial Controls**
- address things people do
- compliance

**technical controls**

**Physical Controls**
- Hvac
- fire suppression
- EMI shielding
- lighting
- signage
- fencing and barricades
- guards
- motion detection
- video
- locks
- mantraps
- access lists
- proximity readers
- biometirc controls
- alarms

### types of security controls
**Preventive controls**
- stop threats from coming in
- IPS
- Firewall

**Detective controls** 
- identify a threat that has landed
- IDS

**Corrective Controls**
- reduce effects of a threat
- forensics
- incident response

**Deterrent controls**
- a little more lax than preventive
- can balance utility and security

**Compensating controls**
- addresses threats that do not have a straightforward solution


selecting safeguards and counter measures
control - limit or constrain behavior
safeguard - 
countermeasure - mitigation

Countermeasures: must have specific purpose

Security responsibilities:
delete redundant and guest accounts
training
install software and tools


Drills

Pricing / costs of countermeasures
- product costs
- implementation
- compatibility with overall security
- environmental costs
- testing costs
- productivity cost of downtime or disruption

### monitor and control the risk response
- determine whether the goals are being met
- are new risks created by the counter-measure?
- certifications and accreditations

# IT and Network Infrastructure Risk
**risks**
intellectual property
finances and financial data
service availability and productivity
opportunity cost
reputation

# who are the perpetrators?
Black Hat: no authorization, do not disclose
White Hat : ethcial hackers, with authorizartion, pen testers, disclose vulns
Gray-hat: people with abilities who could go black or go white, may or may not disclose

# RTV in an IT infrastructure
EULA to limit risks

tools to find software vulns:
Qualsys
Nessus
Nikto
OpenVAS

National Vulnerability Database
https://nvd.nist.gov

vulnerability window - the time between the announcement of a vulnerability and the application of a patch

zero-day : a vuln without a patch
the name comes from the fact that the vulnerability window is zero days

Zero Day initiative:
https://www.zerodayinitiative.com/advisories/published/

you cannot eliminate threats, but you can protect against vulnerabilities.  that prevents the threat from exploiting the vulnerability.
goal is to eliminate or address as many vulnerabilities as possible

threat can be malicious or accidental - must address them all

**Most common threats**
- malicious software
- hardware or software failure
- internal attack
- equipment theft
- external attack
- natural disaster
- espionage
- terrorism

## monitoring
where are threats most likely to occur?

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
- make assetts unavailable / destruction
- DoS - ("Smurf")

## what is a malicious attack?
a threat on an IT system

**fabrications**
- a creation of a deception
**interceptions**
- eavesdropping, etc
**Interruptions**
- break in communication channel
**Modifications**
- alteration of data or files


### active threats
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
	- capturing data packets and retransmitting them, often causing problems
	- resend authentication communications and reuse
- man in the middle
	- gain access as a hop in the transmission chain, but keep the connection alive
	- web spoofing
	- act as server to client, and client to server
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

# common attack vectors
vs. availability
vs. people
vs. IT assets

**Social Engineering**
- authority
- consensus / social
- dumpster diving
- familiarity / trust
- hoaxes
- impersonation
- intimidation
- scarcity
- shoulder surfing
- smishing - sms phish
- tailgating
- trusted users
- vishing - telephone phishing
- urgency
- whaling

**wireless network attacks**
- bluejacking - bluetooth hack
- bluesnarfing - sniffing bluetooth
- evil twin / rogue access point - set up a fake wireless network
- IV attack - modify the Initialization Vector to try to decrypt an encryption key over time
- Jamming / interference
- NFC attack
- packet sniffing
- replay attacks
- war chalking - create a physical map of a wireless network and access points
- war driving - drive around to look for open ttansmissions
- WEP / WPS cracking

**web app attacks**
- remote code execution with access
- buffer overflow
- client side malware
- cookie manipulation
- XSS
- CSRF
- directory traversal / command injection
- Header manipulation
- integer overflow
- LDAP injection
- Local Shared Objects LSO - using Flash cookies
- Malicious add-ons
- SQL injection
- watering hole attack
- XML injection
- zero day

