IT manager still has to oversee the cloud 
# SLA
## Common Components
- goals and objectives
- services provided and not proverded
- uptime
- provider's uptime monitoring capabilities and event notification
- pricing / per resource use
- support operations, times, and policies
- availability of logs 
- data center locations
- data privacy policy
- provider's security policies, procedures and certifications
- multi-tenant?
- roles and responsibilities and shared responsibilities of both parties
- backup policies and procedures
- data ownership and exporting capabilities
- constomer onboarding 
- provider indurance and liimitations of liabilirties
- provider's reporting capabilites, format, and frequency
- resolution steps for customer in event of disagreement or grievance



![[Screenshot 2025-12-09 at 10.16.45 AM.png]]

# Leveraging Managed Service as a Solution Providers
![[Screenshot 2025-12-09 at 10.18.07 AM.png]]

Allow company to focus on development, not administration

# SWOT analysis of a certain scenario
Stregths
Weaknesses
Opportunities
Threats
![[Screenshot 2025-12-09 at 10.21.00 AM.png]]

# Know your system's dataflow

managers should create a diagram of the flow of company data and identify points for internal controls and auditing

# Understand cloud provisioning
how to move your resources to the cloud
provisioning = the process of establishing a cloud resource for use
- who will perform the provisioning ?
- in advance or just in time?
- physical or virtual ?
- required configuration and CPU, RAM, bandwidth, storage, etc
- security requirement and how to satisfy them
- can you automate provisioning using IaC - Infrastructure as code
- what metrics you need to monitor
- beware of cloud sprawl

# vendor lock in
SLA should provide data ownership, exit safeguards and procedures and data in a format  compatible to other providers

# source code escrow
places a copy of the provider's source code with a third party escrow company.  if the provider fails, the client can acquire the source code to retrieve data and restore systems

# system backups
what is the provider's backup process
who owns the backup?
is it safe and encrypted?
where are the encryption keys?
how often is it backed up?
where is it and is it isolated?
warm or cold?
recovery time
configuration file backups

**test backups regularly**

RPO Recovery Point Objective should be in SLA - specific point in time to which the provider can restore data
and RTP - Recovery Time Objective - how long will it take

# Distributed management task force DMTF

standards and recomendations for managing cloud and virtual services

# Logs and Audit capabilites

# Training and onboarding

# Provider Security policies and procedures

- employees
- multitenancy
- e-commerce processing
- encryption
- firewalls
- intrusion detectoin
- physical security
- geographical security
- certifications

# Specific Data Privacy Requirements

# Scaling Planning and capabilities
how much and how fast might  you need?
When does it make sense to scale?

# Testing and validation

# Know economics of cloud and Return on Investment
and be able to monitor expected use and costs
plan for costs of scalabiulity

# Frameworks 
## ITIL Information Technology Infrastructure Library
## ITSM - IT Service Management

provide a baseline processes proceduredsm operations, and services

- strategy
- design
- transition
- operation
- improvement

# Cloud management service companies:
Jitterbit - synthesize different cloud providers
DataDog - monitoring 
Splunk - system monitoring
	- queryable application insights and metrics


