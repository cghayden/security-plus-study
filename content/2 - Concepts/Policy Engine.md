
The **Policy Engine (PE)** is the decision-making component of a Zero Trust Architecture (ZTA). It evaluates requests for access and determines whether access should be granted, denied, or restricted. The Policy Engine is part of the **Control Plane**.

The Policy Engine does **not** enforce access decisions itself. Instead, it analyzes policies and context, then sends its decision to a [[Policy Administrator]], which coordinates enforcement through a [[Policy Enforcement Point]].

## Purpose

The Policy Engine answers the question:

> Should this subject be allowed to access this resource right now?

Unlike traditional access control models that may rely on static permissions, the Policy Engine continuously evaluates context and risk.

## Inputs Evaluated

The Policy Engine may consider:
### Identity
- Username
- Group membership
- Role (RBAC)    
- Attributes (ABAC)
### Authentication Status
- Password verification
- Multi-factor authentication (MFA)
- Authentication strength
### Device Posture
- Operating system version
- Patch level
- Antivirus status
- Disk encryption status
- EDR/AV health
### Environmental Factors
- Geolocation
- Time of day 
- Network location
- Risk score
### Threat Intelligence
- Known malicious IP addresses
- Threat feeds
- Indicators of compromise (IoCs)
### Organizational Policies
Examples:
- Finance users may access accounting systems.
- Contractors may not access production databases.
- Non-compliant devices may only access remediation services.
    
## Access Decisions

The Policy Engine may return decisions such as:
- Allow
- Deny
- Allow with restrictions 
- Require MFA
- Require device remediation
## Example

A user attempts to access a cloud application.

The Policy Engine evaluates:
- User identity
- MFA status
- Device compliance
- Current risk level
    
Result:
```text
User: Corey
MFA: Passed
Device: Compliant
Risk: Low

Decision: Allow
```

If the device is not compliant:

```text
User: Corey
MFA: Passed
Device: Missing critical patches

Decision: Restricted Access
```

## Relationship to Other Components

### [[Policy Administrator]]
Receives the Policy Engine's decision and coordinates enforcement.

### [[Policy Enforcement Point]]
Actually enforces the decision by allowing, denying, or restricting access.

## Access Request Flow

```text
Subject
   ↓
Policy Engine (Decides)
   ↓
Policy Administrator (Implements)
   ↓
Policy Enforcement Point (Enforces)
   ↓
Resource
```

## Examples in Practice

A Policy Engine may exist within:
- Zero Trust platforms
- SASE solutions
- NAC solutions
- Identity providers (IdPs)
- Conditional Access systems
    
Examples include:
- Microsoft Entra Conditional Access
- Zscaler Zero Trust Exchange
- Palo Alto Prisma Access
- Cisco ISE
    
## Exam Notes

- The Policy Engine is part of the **Control Plane**.
- The Policy Engine makes access decisions.
- The Policy Engine does not directly enforce access.
- The Policy Engine evaluates identity, device posture, risk, and policy.
- Remember:
    

> Policy Engine = Decides

## Related Notes

- [[Zero Trust Architecture]]
- [[Policy Administrator]]
- [[Policy Enforcement Point]]
- [[Adaptive Identity]]
- [[Least Privilege]]
- [[Microsegmentation]]
- [[NAC]]
- [[SASE]]
