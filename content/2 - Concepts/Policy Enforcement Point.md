The **Policy Enforcement Point (PEP)** is the component in a Zero Trust Architecture (ZTA) that enforces access decisions.

**Part of the Data Plane**
A Policy Enforcement Point receives instructions from a [[Policy Administrator]] and applies those decisions to network traffic, application requests, or resource access attempts.

The PEP does not make policy decisions. It simply enforces them.

## Purpose

The Policy Enforcement Point answers the question:

> How do we actually allow or deny access?

It is the gatekeeper between a subject and a protected resource.

## Responsibilities

- Allow access
- Deny access
- Restrict access
- Terminate sessions
- Enforce authentication requirements
- Control communication between subjects and resources

## Access Request Flow

```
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

## What the PEP Does

### Allow Access
If access is approved, the PEP permits traffic and establishes the connection.
### Deny Access
If access is denied, the PEP blocks the connection.
### Restrict Access
If limited access is granted, the PEP enforces the restrictions.

## Relationship to Other Components

### [[Policy Engine]]  (Control Plane)
Makes the access decision.
### [[Policy Administrator]]  (Control Plane)
Implements the decision and communicates it to enforcement systems.
### Policy Enforcement Point ( Data Plane )
Executes the decision.

## Common Examples

### Network Security

- Firewall
- Next-Generation Firewall (NGFW)
- NAC appliance
- VPN gateway

### Application Security

- Reverse proxy
- API gateway
- Web Application Firewall (WAF)

### Cloud and Zero Trust

- SASE gateway
- ZTNA gateway
- Secure access broker

## Example: NAC

A user connects a laptop to the network.

The [[Policy Engine]] determines:

- Device is non-compliant

The [[Policy Administrator]] decides:

- Place device in remediation VLAN

The NAC switch port (acting as a PEP) enforces:

- Restricted network access

## Example: Firewall

A user requests access to a protected application.

The [[Policy Engine]] decides:

- Access denied

The firewall (acting as a PEP) blocks the connection.

## Real-World Analogy

Imagine entering a secure building.

### [[Policy Engine]]

Determines:

- Should this person be allowed access?

### [[Policy Administrator]]

Issues instructions:

- Grant access to Floor 3

### Policy Enforcement Point

Controls the door:

- Unlock door
- Keep door locked

## Control Plane vs Data Plane

### Control Plane

Contains:

- [[Policy Engine]]
- [[Policy Administrator]]

Responsible for making and communicating decisions.

### Data Plane

Contains:

- Policy Enforcement Point

Responsible for enforcing decisions on actual traffic and access requests.

## Security+ Exam Notes

- The PEP is part of the **Data Plane**.
- The PEP enforces access decisions.
- The PEP does not make policy decisions.
- Firewalls, NAC systems, VPN gateways, and reverse proxies can all function as PEPs.
- The PEP is typically the component closest to the protected resource.

### Memory Aid

- **Policy Engine = Decides**
- **Policy Administrator = Implements**
- **Policy Enforcement Point = Enforces**

## Related Notes

- [[Zero Trust Architecture]]
- [[Policy Engine]]
- [[Policy Administrator]]
- [[NAC]]
- [[SASE]]
- [[ZTNA]]
- [[Microsegmentation]]
- [[Least Privilege]]