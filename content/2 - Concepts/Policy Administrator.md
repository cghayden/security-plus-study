
The **Policy Administrator (PA)** is the component in a [[Zero Trust Architecture]] (ZTA) responsible for **carrying out** access decisions made by the [[Policy Engine]].

The Policy Administrator does not decide whether access should be granted. Instead, it receives decisions from the Policy Engine and coordinates their implementation through one or more [[Policy Enforcement Point]]s.

## Purpose
The Policy Administrator answers the question:
- How do we implement the Policy Engine's decision?
It acts as the intermediary between policy evaluation and policy enforcement.

## Responsibilities
- Receive decisions from the [[Policy Engine]]
- Establish, modify, or terminate sessions
- Configure [[Policy Enforcement Point]]s
- Distribute authorization information
- Coordinate enforcement actions

## What the Policy Administrator Does

### Access Approved
The [[Policy Engine]] determines that access should be granted.

The Policy Administrator may:
- Create a session
- Generate authentication tokens
- Configure access permissions
- Instruct a Policy Enforcement Point to allow traffic
### Access Denied
The [[Policy Engine]] determines that access should be denied.

The Policy Administrator may:
- Refuse session creation
- Instruct a Policy Enforcement Point to block traffic
- Trigger additional authentication requirements
### Restricted Access
The [[Policy Engine]] determines that limited access should be granted.
The Policy Administrator may:
- Assign a remediation network
- Restrict application access
- Limit access to specific resources
## Example
A user attempts to access a cloud application.
The [[Policy Engine]] evaluates:
- Identity
- Device posture
- MFA status
- Risk score
    
Decision:
```text
Allow Access
```

The Policy Administrator then:
```text
Create Session
Issue Token
Configure Access Rules
Notify Policy Enforcement Point
```
The user is granted access.
## Relationship to Other Components

### [[Policy Engine]]
Determines whether access should be granted.
The Policy Administrator receives the decision.
### [[Policy Enforcement Point]]
Enforces the decision.
The Policy Administrator instructs the enforcement point what action to take.

## Access Request Flow

```text
Subject
   ↓
Policy Engine
   ↓
Policy Administrator
   ↓
Policy Enforcement Point
   ↓
Resource
```

## Real-World Analogy
Imagine entering a secure building.
### Policy Engine
Determines:
```text
Should this person be allowed in?
```
### Policy Administrator
Tells security personnel:
```text
Issue a visitor badge.
Open the appropriate door.
Grant access to Floor 3.
```
### Policy Enforcement Point
Actually unlocks the door and controls entry.
## Examples in Practice
Functions similar to a Policy Administrator may be found in:
- Identity and Access Management (IAM) systems
- NAC platforms
- SASE platforms
- VPN gateways
- Zero Trust access brokers
Examples include:
- Cisco ISE
- Microsoft Entra
- Zscaler
- Palo Alto Prisma Access
## Exam Notes
- The Policy Administrator is part of the **Control Plane**.
- It does not make access decisions.
- It does not directly enforce access.
- It receives decisions from the [[Policy Engine]].
- It coordinates enforcement through a [[Policy Enforcement Point]].
    
Remember:
> Policy Engine = Decides
> Policy Administrator = Implements
> Policy Enforcement Point = Enforces
## Related Notes
- [[Zero Trust Architecture]]
- [[Policy Engine]]
- [[Policy Enforcement Point]]
- [[Adaptive Identity]]
- [[Least Privilege]]
- [[Microsegmentation]]
- [[NAC]]
- [[SASE]]