
Business drivers:
what  supports the business's objectives, "drives" the institution
people, data, financials, goals

# risk management's importance to the organization

risk management is an organization's ongoing process of identifying, assessing, prioritizing, and addressing risks and is a core business driver

the businesses that survive are the ones that are prepared for risks

security must be aligned with the strategic plans and goals so it is not seen as opposed to the goals

risk management:
- minimize the effects of negative risks
- maximize the effects of positive risks
threat - an opportunity to exploit a vulnerability
risk = threat * vulnerability

vulnerability is the likelihood that a specific threat will be carried out

risk = probability of a threat * likelihood of a vulnerability = risk  of the event
risk * value of resource = expected loss

also assess the positive risk

don't limit risk assessment to just inside the organization
- what if a vendor faces a disruption --> impacts your ability to conduct your business
- the suppliers to the vendors
- all of the supply chain

**inherent risk** - risk as it currently exists
**residual risk** - what remains after implementing controls

risk methodology - a description of how risk will be managed
- risk identification process --> risk register / list of risks
- risk register:
	- description
	- expected impact
	- probability
	- steps to mitigate
	- rank
- brainstorming, survey, polls, anonymous feedback
delphi method - formal, anonymous surveys in multiple rounds, allowing for feedback
- RTV assessment of each of the 7 domains

# Risk 
"How much risk is this organization willing to take to achieve its goals?"

Mindset:
**Expansionary** - Rapid growth, innovation, market share
**Neutral** - Balance Risk and Reward
**Conservative** - Stability, compliance, minimizing risk

## Expansionary
aggressive
accept more risk
"Gain market share quickly," "innovate rapidly," "first to market"

startups, high innovation markets
## Conservative
prefers stability and wants to minimize risk.
- Avoids uncertainty
- Prefers proven technologies
- Implements extensive controls
- Changes slowly and deliberately

banks, healthcare, defense, energy
## Neutral
balanced risk and reward
case by case
Many mature businesses
Organizations that want growth but not at any cost

Security implications:
- Balanced security controls
- Risk-based decision making
- Formal cost-benefit analysis
Exam clue:
> "Balance security with business needs"  
> "Evaluate risk versus reward"


# BIA, BCP, DRP
### BIA - Business Impact Analysis
- identifies the business functions that are crucial for the org to conduct business.
- these operations must be restored first
- analysis of a biz's function and activities that classifies them as critical or non-critical
- **each critical function** is described in its own section, including recovery goals and requirements:
	- RPO - Recovery Point Objective
		- the target state of recovered data that allows and org to continue normal ops
		- maximum amount of acceptable data loss
		- how to backup, recover, prevent loss pr correct loss
	- RTO - Recovery Time Objective
		- maximum allowable time in which to recover the function
		- time helps inform recovery methods
	- Business recovery requirements
		- prerequisite functions that must be operational for this function to be recovered
		- informs sequence of recovery
	- Technical Recovery requirements
		- technical prerequisites needed for this function

## BCP - Business Continuity Plan
- written plan for a structured response to any events that disrupt critical business activities
- how to ensure critical business operations can continue with the least interruption and damage to the business and people
- it **addresses interruptions** ( more minor than disasters) 
-  informed by BIA
- primarily addresses the processes, resources, equipment and devices needed to conduct critical business
- mostly only addresses the critical functions of a business
- sets priorities
- people always come first
	order or prioriies:
		wellbeing of people
		continuity of critical business functions
		continuity of components in the 7 domains
- **BCP elements:**
	- statement defining policy standards, procedures, and guidelines for deployment
	- roles and responsibilities
	- emergency response procedures for personal safety
	- situation and damage assessment
	- salvage and recovery
	- alternate facilities to use for operations

## DRP - Disaster Recovery Plan
part of a BCP
- actions neccesary to recover resources
- prioritizes what is required by the BCP ( each listed essential resource )
- identify threats -> disaster threat analysis
- document likely impact of each threat or group of threats
- loss of whole building?  loss of just a floor or team?
- document business and technical requirements for each scenario
- likely requires access to assets / information about assets:
	- inventory - assets and hardware software
	- list of alternate facilities and triage locations
	- list and contact of business partnetws and vendors
	- contact for disaster recovery team memnbers
	- required critical IT and business functions and access, and recovery steps
- communications team and process
#### Data Center Recovery ( on site data, not cloud )
- Hot site
	- closest mirror to original site
	- fastest recovery, most expensive
- Warm Site
	- utilities and basic hardware ready to set up
	- less expensive, slower to get up
- Cold Site
	- basic utilities, no infractructure
	- lest expensive, slowest
	- all hardware, software and data must be set up from nothing
- Mobile Site
	- Trailer with necessary environmental utilities ready to go as cold or warm site
#### DRP Testing
- checklist test
	- follow the steps, provide feedback,
- structured walk through / tabletop exercise or conference room test
	- checklist with role playing
- Simulation test
	- more engaged structured walkthrough without dispution to service
- Parallel Test
	- test out alternate data center without interrupting primary
- Full Interruption Test
	- try to do a full switchover
#### Preventative components of a DRP
- local mirroring of disk systems and RAID - Redundant Array of Independent Disks
- Surge protectors
- Uninterruptible Power Supply
- fire prevention
- antivirus / IT security


# Assessing RTV's

Can start with a common risk assessment methodology

**Risk Managment Guide for IT systems NIST SP800-30**
http://csrc.nist.gov

**Operationally Critical Threat, Asset, and Vulnerability Evaluation OCTAVE**
[https://resources.sei.cmu.edu/library/asset-view.cfm?assetid=644636](https://resources.sei.cmu.edu/library/asset-view.cfm?assetid=644636)

**ISO / IEC 27005:2018 Information Security Risk Management**
[www.iso.org](http://www.iso.org/)

# Closing the Information Security Gap

**Security Gap** -  the difference between the security controls in place and those identified as needed

**Gap analysis** - do regularly and ongoing
- assemble and review all policy, standards and procedures documents and implementation
- keep inventory up to date
- encourage open communication between employees to speak up about any known issues or changes, do regular surveys
- prioritize
- documentation
- determine cause of gaps
	- lack of training
	- non compliance
	- unintended consequences
	- change of hardware / software
	- config changes
	- external changes or requirements



# Adhering to compliance laws (page 127)
- FERPA
- FFIEC
- COPPA
- GLBA
- Security Reform Act
- PATRIOT Act
- SOX
- [[FISMA]] 2002
- CA Security Breach Act
- PCI DSS 1.0
- HIPAA
- [[FISMA]] 2014
- GDPR
- CCPA
- PCI DSS 3.2.1


# Keeping Private Data confidential

once confidential data is breached, it cannot be "fixed", undone

AAA

Authentication Controls
- Password, PIN and 2FA
- smart cards and tokens
- Biometric
- Digital services
- challenge-response handshakes
- Kerberos authentication
- One-time passwords

Authorization Controls
- Server rules and permissions
- ACLs
- IDS , IPS
- Physical controls
- net traffic filters / firewalls

# Mobility is a business driver

BYOD
business assets is owned by the employee
BYOD policies must address:
- data ownership
	- must distiguish personal contacts and email and messges from business assets, contacts, emails, etc.  who owns what
- support and maintenance responsibilities
- software updates 
- antivirus managment
- forensics - devices may be confiscated and examined 
- Privacy, 
- data wipe standards
- off boarding device inspection
- adherence to corporate AUPs
- User acceptance
- Architecture and Infrastructure, software
- legal details
- AUP
- Media and video

Other Mobility Options:
CYOD - choose your own device, compan managed
COPE - company owned, personally enabled
COBO - company owned, business only

## Endpoint and device security
- full device encryption
- remote wiping
- lockout timer
- password protection
- GPS
- third party (security team) control software and MDM - mobile device management software
- storage segmentation
- asset tracking - all devices tracked as IT assets
- disable specific apps or features

















