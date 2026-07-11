Access Control is the process,
Access Control**s** are specific ways to protect access to a resource 

# Four-Part Access Control

## 1. Identification
Who is asking to access the asset
## 2. Authentication
is the user who wants access who they claim to be?
## 3. Authorization
what can the users access ?
## 4. Accounting
how can actions be traced to an individual?
keep track of al changes to data and who made them
keep track of who logs in, when and from where

## 2 phases of access control process:
- Policy definition
	- authorization definition process
		- determine who has access and what they have access to
- Policy enforcement 
	- grant or deny requests for access based on authorizations defined in Definition phase
	- identification
	- authentication
	- authorization execution
	- accountability

# Two types of Access Controls
## Physical Access Controls
access to physical resources
authorization policy defines who is allowed physical access
## Logical Access Controls
who can get into a system and what tasks they can perform

### Security Kernel
part of hardware, software, or firmware that enforces access control for a computer system.
central point of access control
steps the security kernel takes:
1. intercept requests to access an asset, via **reference monitor concept**
2. refers to the rules in its security kernel database to determine access rights. 
	1. database may be an ACL, a directory, or set of permissions
3. allow or denies access, and logs all attempts and results in audit log

#### Trusted Operating Systems 
 have enhanced and supplemental controls for higher risk / sensitive data
 **Common Criteria** - set of criteria for enhanced security
## Access Control Policies
set of rules that allows a specific group of users to perform a specific set of actions on a specific set of resources
applies to automated systems as well as people

4 central components of access control policies:
1. Users / subjects
2. Resources / objects - protected objects in the system
3. Actions / requests - activities that can be performed by authorized users on the resources
4. Relationships - optional conditions / permissions between users and resources, such as *read, write, execute*
# Authorization Policies
- first step to controlling access is to define authorization rules.
- group member policy or authority level policy
## individual level
most detailed
each user has specific assigned privileges
requires a lot of administrative time to stay current
## group level
defined by what group a user is in
reduces admin workload
example - can change policy at the group level and it affects each user in that group or with that type of card or access device
## authority level policy
based on level of authority
# Identification: Methods and Guidelines
first step in enforcing the policies is to identify the user
**Identification** - of a user, process, or other entity

**username / smartcard**
**biometrics**
## identification: guidelines

**nonrepudiation** - guarantee that every action is associated with a unique indentity
**accounting** - associating an action with a unique user - must include nonrepudiation
# Authentication: Processes and Requirements
users validate / prove identity claimed during identification
is the user requesting access really who/what they claim
## 7 types of authentication
Knowledge - some user knows ( PIN, password,...), "What you know"
Ownership - something users has ,... smartcard, badge, "something you have"
Characteristics - biometrics - attribute unique to you - fingerprint... " something you are"
( **know** **have** and **are** = the classic 3 )
Action - action you can perform ... reproduce a signature, "something you can do"
Behavior - unique observable trait or behavior , "something you exhibit"
Location - 
Relationship - trust by association, "someone you know"
### knowledge
the weakest
have password policies
### ownership
synchronous tokens
	- time based
	- event based - couinter incremented with each use
		- problem is password generated but not used
	- continuous authentication - validation is continuous by proximity
asynchronous tokens
- challenge response technology
- 1 - user has a device or software on authenticated devices that generates a password based on a token from the authentication server.  sometimes a PIN is also required
	- the mobile device itself become the token, a sit handles the token and password exchange
- 2 - USB token - gives proof of possession
- 3 - smart card. - no transmission of password and id needed
### biometrics / characteristics
not 'who is this', but 'does these characteristics match what is known about the person they claim to be'

2 types of biometirc measures:
**Static** - what you are

**Dynamic** - patterns in what you do - ways you type, talk, voice inflection
- voice - no longer secure (AI)
- keystroke - very secure, good for constant authentication
- signature - penstroke speed, direction and pressure.  can be very accurate
- gait analysis

**concerns with biometirics**
- accuracy concerns
	- FRR - false rejection rates
	- FAR - false acceptance rate
	- CER - crossover error rate = point at which the two rates are equal = system's accuracy as a percentage.
	- level of error accepted depends on use
- acceptability concerns 
- reaction time - need quick operation for some access points

**advantages of biometircs**
- test of physical presence
- nothing to rememebr or lose
- difficult to fake
- 
**disadvantages of biometircs**
- characteristics may change
- accessibility concerns
- deciding what to use 
- response times ( maybe)
- expense
- privacy concerns


### action
 - dynamic biometric
### location
- location mismatches can be checked
### single Sign-On - SSO
one authentication handles all authorizations across the network
**advantages:**
- efficient
- users more likely to use strong passwords when they only need one.
- continuous, clear authentication
- centralized administration
**disadvantages:**
- compromised password opoen up more access
- MFA required
- Difficult in implementation
- authentication server is a single point of fauilure
**ways to handle SSO**
- single server
- federated - share use credentials across several servers
- transitive trust - like federated - credentials sent oly to trusted servers
- Attestation - use a trusted authority to confirm the process

### SSO Processes
#### Kerberos
Kerberos Key Distribution Center Server KDC
computer network authentication protocol allow nodes communicating over a nonsecure network to porove their identity to one another in a secure manner.  also a software suite distributed by MIT.  client server model. mutual authentication between user and server.  protected against eavesdropping and replay attacks.
users send ID and access request through the Kerberos client software to the KDC.  At the KDC, the auth server verifies, and if good, sends a ticket, a unique time-stamped and time limited key for the requested service.  
#### SESAME
- Secure European System for Applications in a Multi-Vendor Environment
- a research and development project
- developed to address weaknesses in Kerberos
- improvement = using both symmetric and asymmetric keys
- offers public key cryptography and role-based access control abilities
#### [[LDAP]] 
- Lightweight Directory Access Protocol
- open source
- offers handling of access control credentials for admins to manage logon and access credentials on devices across a network
- not complete, but part of many SSO solutions.
- must secure LDAP messages - use SSL

#### [[SAML]]
### 2FA / MFA
use two types of authentication
for example, ownership and knowledge
smart card + PIN = ownership and knowledge
PIN, passwords, and security are all knowledge based
token and smart card are each ownership based
# Policies and Procedures for Accountability
accountability - tracing an action to a person or process
track changes, access, and errors,
allows you to hold users accountable for what they do on the systems

**Log Files**

goals of monitoring and reviewing:
detect questionable actions
software can monitor activity logs
continuous monitoring
suspicious activity needs a context - patterns over time, periodic reviews needed
## Data Retention, Media Disposal, Compliance Requirements
Policies that outline data handling, storage and disposal.
- HIPAA
- FACTA - Fair and Accurate Credit Transactions Act
	- businesses must destroy personal data before discarding
- CCPA California Consumers Protection Act
- GDPR  General Data Protection Regulation
## procedures
Defense In Depth - various layers of protection at many locations
multiple security controls must be breached in order to gain access
## types of security controls
- Administrative
- Logical / technical
- Hardware
- Software
- Physical
## Media Disposal Requirements
degausser - creates a magnetic field that erases data from magnetic storage media
overwriting - repeatedly write random characters over data.
# Formal Models of Access Control
## DAC Discretionary Access Control
the owner of the resource decides who gets in and changes permissions as needed;
permissions can be transferred
"a person with access permissions can pass that permission on"
may need a "need to know" policy for classified or sensitive information
### Operating System Based DAC
security administrators must maintain the access controls of Operating Systems
must balance effectiveness vs. efficiency
secure while making sure people have access to everything they should

Access controls: OSs contain role based and rule based settings
New Users: standardize the process for efficiency and accuracy
Periodic Reviews - make sure special permission are not extended beyond necessity

**Least Privilege** : grant the minimum access that allows a user to accomplish what htey need.  just enough suthorization for users to do their jobs.
difficult to maintain

**Separation of Duties**
dividing a task into a series of unique activities to be performed by different people.
prevents people from creating and approving their own work
example: dual control - dual locks, need 2 people who only know their combination, or simultaneous unlocking or approval

**Need to Know** - prevent access to information to people unless they need it.
### Weaknesses in the above controls:
**Collusion** : users work together to bypass the controls.  Jonb rotation reduces this risk ( break people up)
**Covert channels** - hidden ways of passing information:
- Timing - signaling from one system to another
- Storage - data gets into wrong places
### Application Based DAC
App presents only the options that the user is authorized to use.
controls and categories of data and user authz must be included in the dtabase records

### Permission Levels
- User-based
- job based
- Project based
- Task based

## MAC Mandatory Access Control

permissions cannot be transferred
access based on the sensitivity of the resource and security level of the subject
Security policies must include MAC rules

Sensitivity applies to resources / objects
Privilege, clearance level applies to subjects, ( people, programs )

Owner and system jointly make the decision on access

temporal controls included in MAC ( time of day restrictions )
- often with role-based controls

## Nondiscretionary Access Control
closely managed by the security admin, not file owners
does not rely on compliance of file users
good for highly sensitive information
## Rule-Based Access Control
access based on a list of rules maintained by [[Data Owner]] determines access to users, such as r,w,x
not good where users lack the technical skills or training

### ACLs
Mac / Linux, = r,w,x
Windows ACLs - share and security permissions
- Share permissions: full, change, read, deny
- Security permissions: Full, modify, list, read-execute, read, write, special, deny
- deny overrides all others
- implicit deny if no ACL exists

## Role Based Access Control RBAC
security admin assigns roles to users or groups
Windows uses global groups to manage RBAC

start = a clear list of role definitions = **role engineering**
RBAC is nice because it provides an outline of the structyre of an organization

## Content Dependent Access Control
based on what is contained in the data
an "arbiter program" - software - is required to introspect data to see each record.

example -  manager may have access to employee data of their own department but not other employees

## UI and functional Controls
based on logged in user
Database View controls

physical limitations of devices
encryption

## Bell-LaPadula Model
focuses on confidentiality of data and the control of access
## Biba integrity model
focuses on integrity
addresses weakness of Bell-LaPadula
- a subject cannot read objects that have a lower level of integrity than the subject
- a subject at a given integrity level can only read objects at the same integrity level or higher.
- a subject cannot change objects that have a higher level of integrity
- a subject cannot ask for service from subjects that have a higher integrity level

## Clark - Wilson integrity model
focuses on **internal** threat - what happens when authorized users try to perform un-authorized actions ( not part of Biba)
- stops unauthorized users from making changes
- stops authorized users fro making improper changes
- maintains internal and external consistency
- strong constraints on data to prevent unintended errors 
- access controlled by permission to execute
- subject bound to program
- program bound to object
- ( no direct subject to object )

## Brewer - Nash integrity model
can separate competitors data when in the same systems
- Chinese Wall security policy
- prevent conflict of interest

# Effects of Breaches in Access Control

# Threats to Access Controls
some ways access controls are compromised:
- Physical Access
- Eavesdropping by observation - photos, videos that are posted, physical observation on premises
- Bypassing security
- hardware, software, and app exploitation
- reusing discarded media
- electronic eavesdropping
- intercepting communication
- accessing networks

# Effects of Access Control Violations
# Credential and Permissions Management Systems
one way to help manage is Microsoft Group Policy
Group Policy Object is a collection of settings that can be applied to a group of computers
# Centralized and Decentralized Access Control
## Centralized
a common entity decides and administers control
AAA servers
- user accounts on a central host
- reduce design errors
- reduce training (only one system)
- improves compliance auditing
- reduces help desk calls - UI is consistent
- DRAWBACK - central point of failure

Types of AAA servers
- RADIUS
- TACACS+
- DIAMETER protocol
- [[SAML]] standard

### Radius
Remote Authenticatin Dial-In User Service
most popular
2 config files:
	- client config file contains client address and shared secret for transaction authentication
	- user config file contains user ID and authentication data and connection and  authorization info

3 steps auth process
1. network access server (NAS) decrypts the users UDP access request
2. NAS authenticates the source
3. NAS validates the request vs. the user file
4. NAS responds by allowing or rejecting access or requersting more info

### TACACS+
Terminal Access Controller Access Control System Plus

IETF standard
uses a single config file to:
- control server operations
- define users and attribute / value pairs
- control authentication and authz procedures
- from Cisco

Steps:
1. TCP --> client sends service requerst with the header in cleartext and an encrypted body containing the userId, password and shared key
2. reply contains permit / deny as well as attribute/ value pairs for the connection config, as required

### DIAMETER
a protocol
based on RADIUS
defines how an AAA server should communicate and operate
works well with stable and static workforce ( radius itself is good for mobile workforce)
includes:
- base protocol: defines the message format, transport, error reporting, and security used by all extensions
- Extensions - conduct specific types of authn, authz or accounting transactions
uses UDP, (unlike RADIUS).
- UDP in P2P mode

### [[SAML]]
Security Assertion Markup Language
SSO

## Decentralized Access Control
handles decisions and admin locally
managers closest to the systems and users
more quick to respond to changes and needs,
no single point of failure

more confusion, loss of standardization

2 most common:
PAP - Password Authentication Protocol - cleartext
CHAP - Challenge - handshake auth protocol - hashes passwords with a one time challenge number

## Bridging the gap between Centralized and Decentralized controls:
### [[OAuth]] - trying to support both centralized and decentralized control models

**HOTP** HMAC Based One Time Password used with an auth server
**TOTP** - time based one time password = time stamp  + hash

### IAM - Identity and Access Management
verified identities can fulfill authn/z across services

### PAM - Privileged Access Management
subset of IAM to allow more fine grained levels of access with one ID

# Privacy Considerations with controls, and AUPs
businesses must establish clear communication and policies  and training about what is private and what is not on their networks and devices.  and what employees can and cannot do.
stake claim over it cyber-dominion

Logon banners 

establish consent and awareness to monitoring and retrieval

responsibility for employee actions

# Cloud computing
Private clouds
Community clouds
Public clouds
Hybrid Clouds

IaaS - Infrastructure as a Service
- access to physical or virtual machines

PaaS - Platform as a Service
- OS's provided
- service provider manages the OS's
- user controls files and use of OS

SaaS - Software as a Service
- no local installation

advantages
- cost
- maintenance
- security
- recovery
- on demand scaling

disadvantages -- 
- vendor lock-in ( hard to move )
- privacy of data - more copies in different locations
- 3rd party reliance
- depends on network connection
- clients must trust the cloud provider

Who is most responsible for AAA in cloud computing?
CSA - Cloud Security Alliance
CCM - Cloud Controls Matrix

CASB - Cloud Access Security Broker
- manage IAM across clouds