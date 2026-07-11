
## ID management challenges

## SSO 
one sign in and coordinated across several services or sites to manage access

## advantages
- fewer usernames and passwords
- less password fatigue
- more efficient
- fewer help desk calls
- centralized location / IT dept. for password mgmt

**disadvantage** = single point of failure

how SSO works :
sign on to auth server
auth server issues a ticket to user
servers validate the users ticket with the auth server
*auth server can handle authentication and authorizations*

password and roles can be manged in one spot - on the auth server --- a cloud service

## FIDM Federated Identity Management
the technologies and protocols that combine to enable a uer to bring security credentials across different security domains / differnet operating systems

## [[SAML]] - Security Assertion Markup Language
packages and communicates security credentials
## the 4 A's ( + I )

*Identification* - profess who you are
*Authentication* - validate the identification
*Authorization* - what you can do and access
*Account Management* - synchronize user accounts - provisioning and deprovisioning
*Audit Logging* - track who is using what and when

## Account Provisioning

From HR - Human Resources and Management
declare who can do what, and access what
*provisioning* = creating a user account on a system

## MFA

## OpenID
allows users to create one account that can be used to log in to multiple sites

better conversion
better sync of data and content across sites and services
reduced software development

## mobile device identity mgmt and security
theft
loss
eavesdropping
phishing
MitM
Inadequate resources
social attacks


## providers and solutions
Okta - full service IDaaS, including portals



**Scenario:** ABC Healthcare recently added some new servers to its IT infrastructure, which now includes five (5) mission-critical systems.  They are shown in the diagram below. Many users are now complaining that there are too many username and password combinations to remember.  In addition, the help desk teams are spending an abnormal amount of time resetting forgotten passwords, which also increases the cybersecurity risk.

**Problem (25 Pts):**  Using the knowledge gained from Chapters 1-5 and the lectures, _**design, describe, and explain**_ how you could solve this problem so that users have only a password to remember.  The system must be secure, offer more than one type of authentication, and automate the onboarding of a new junior accountant through HR. The junior accountant should only receive credentials and access to the training and accounting system.

**Hints:**  Your solution should address identification, authentication, authorization, MFA, accounting, and audit logging.  You may use a diagram as well to help illustrate your solution

The goal would be to implement Single Sign on software, which would handle both authentication and authorization for the companies emplyees.  This one service would coordinate user's access to systems and applications.

Single Sign On is a form of Identification as a Service that allows a user to only have to use one username and password to authenticate into a network, and the Single Sign On service provider handles the authentication and authorization into any other systems and applications that the user needs to access.

Using SSO, a user first authenticates with the SSO authentication server, and returns credentials, or 'ticket' to the user.  Then, any application or server that the users tries to access will take that ticket and communicate with the SSO server to authenticate that user and to also check the user's authorizations.

To get the most secure solution, the SSO provider should implement Multi-Factor Authentication, which is a way to mandate that the user provide two forms of identification in order to authenticate.  This in commonly done through a one time passcode sent to the user's private contact on record once the username and password have been validated.
