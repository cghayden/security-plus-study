# 5 challenges of IoT connectedness

Security
Privacy
Interoperability
Legal and Regulatory compliance
social and economic impacts

# chapter goals:
- evolution of IoT
- impact on life and business
- brick and mortar transformation into e-biz models
- merging of personal and business environments
- impact on business operations
- new challenges created

# Evolution
- optical fiber backbone networks
- mobile

- RFID in supply chain management

- primary driver has been end user consume market

- result has been that push to market of products connectivity has outpaced and outweighed security, privacy and regulation
- and lack of forethought

## drivers of IoT
- TCP-IP based networking
- Connectivity
- smaller and faster computing
- cloud computing 
	- speed of deploying infrastructure 
	- easier access (biz and consumer)
- data analytics
	- who, what, how, and when

## SaaS
software and services hosted and run from the cloud

## converting to a TCP/IP world
- digital communciation protocol has changed how we communincate

## IoT impact on Human and Business Life

today we communicate in 2 ways:
**Real-time**
**Store and forward** - voicemail and email
Unified messaging example = voicemail gets sent to email

**IoT impact on personal:**
Health Monitoring
Home Security and smart home
Online calendars
Tracking of peole and goods
online banking
e-commerce
Customer relatons
Automibiles

**IoT impact on Business:**
- must have online presence
- people expect online inventory management
- supply chain optimization
- remote work
- remoite sensors for utilities, environmental, facilities, and manufacturing
- traffic monitoring
- public safety
- training
- marketing
- AaaS - Anything as a Service-
	- business services moved to cloud and automated

## The internet Society
mission statement

# Transforming to E-Business models
2 kinds - B2C - Business to Consumer
B2B - Business to Business

challenges:
Growing the biz thru the internet
changing into an e-biz
building a secure, visible and scalable web presence
web-based customer service
Internet marketing

**e business strategy?**
changes business functions and ops into web-enabled apps and ops
storefront
marketing
payments
CRM
![[Screenshot 2025-05-13 at 12.43.38 PM.png]]

phase 1 - most like brick and mortar, very basic
phase 2 - 
phase 3 - 


# IP Mobility
Medical field was a huge driver

Each 4G and 5G device has a unique IP address like a wired device
limit is only processing power

people want the experience of a desktop on their mobile devices
## Mobile IP
users can move between segments on a LAN and stay connected, without interruption that would happen using standard TCP/IP, and they will not even notice the change of network
- can be switching between cellular and WiFi

- **Mobile Node MN**
	- mobile device
	- fixed IP address regardless of current network
- **Home Agent HA**
	- A router with additional capabilities
	- keeps track of Mobile Nodes (MNs) it manages.
	- When a MN leaves the local network, the HA forwards packets to the MN's current network
- **Foreign Agent FA**
	- A router with additional capabilities conneted to another network (not the HA network ) 
	- Assigns the MN a local address.
	- When the MN connects to another network that supports Mobile IP, the MN announces itself to the FA
- **Care of Address CA ** - 
	- local address of the MN when it connects to another network
	- FA assigns the COA the the MN and sends it to the HA when the MN connects
	- COA is often the FA address
	- HA forwards any packets for the MN to the COA
	- FA receives the packets and forwards them to the MN
- **Correspondent Node**
	- node that wants to communicate with the MN

MN has a home network.  if it leaves and connects to another network, the FA of the other network sends the COA to the MN's HA.  A CN's send packets to the MN's IP address, at the HA, and it forwards to the COA --> FA --> MN


# New challenges of IoT
## Security Issues
- the most difficult challenge
- it is a global network
- who is in charge
- who has juridiction?

C-I-A

with your devices, you have to consider C-I-A for yourself and your life

considerations:
- outages afftect many more devices
- infrastructure vulnerabilities of connected devices ( electrical meters, etc )
- pushing updates to all of these devices and EOL of them
- owner has little knowledge of how they work, or if they are communicating
- remote access of vendors and support technicians
- not physically secure
- weak defaults
- environmental sensors and devices ( and all others) are points of entry into networks

## Privacy Issues
- personal data protection
- what are your rights in your current location?
- who owns the data
- confidentiality is about data, privacy is about the person
- privacy means protecting data that could identify you as a unique individual
- families need a privacy strategy
- one family membner leak leads to data on the rest
- data from your home is now being sent out to ???
- who owns the data in the device... like a thermostat?
- the metadata? when your data is crunched and combined 
	- ( data bout the data )

further considerations and challenges:
- Privacy Policy
- must accompany any online form where privacy data is collected
- definition of the data and metadata or analytical data use and rights
- ability for user to give consent
- determine the domain of privacy
	- what is the scope of each privacy agreement?
	- will data be sold or shared

questions still arising and needing to be addressed:
- so the data collectors have rights to the data. the metadata?
	- proprietary metadata?
- is de-identification actually truly de-identified?
- how can a person even know what a good privacy posture is?
- do acceptable behaviors translate to IoT?
- Can  a standard of privacy be designed to apply to all IoT universe?

## Interoperability and Standards Issues
needed for succes of device - device communication and to keep costs down
Internet Engineering Task Force
- works on interoperability standards and solutions
Internet Society's Four fundamental principles
- connect
- speak
- share
- innovate

direct or indirect communication (via servers)

need common protocols, including encryption

**challenges for Interoperability Standards**
- proprietary solutions may hinder interoperability
- cost of what is actually needed for privacy and security and interoperability
- time to market hindrance in developing the above
- challenges of coordinating new secure solutions and IoT environments, platforms and protocols
- challenge of updating all deployed devices

## Legal and Regulatory Issues
how is IoT data categorized?
it travels over public networks and resides on servers
state by state differences - users and hosts

device data itself is the new kind of data
our behavior patterns and locations are a new data that is getting collected shared and sent

device liability upon failure and error?  Who is liable?  to what extent?
other people other than the owner may be using it or harmed, or getting data collected

What if the device is used inappropriately or to commit a crime?
Is the manufacturer responsible for an unpatched device that leads to a crime upon the owner or user?

What if *other* IT systems are compromised as a result of a faulty device?

## E-Commerce and Economic Development Issues

- enabling quicker economic growth 
- industrial and infrastructure solutions for underdeveloped countries
- agriculture, energy, water, Quality of life, health, mdeicine
**challenges**
- waiting to address regulatory issues may cause a country to fall behind those that just forge ahead without careful planning
- infrastructure needs
- technical knowledge needs
- tax collection