**Secure Access Service Edge**

**SASE combines:** 
Networking:
- [[SD-WAN]]
Security:
- Firewall as a Service (FWaaS)
- Secure Web Gateway (SWG)
- Cloud Access Security Broker (CASB)
- Zero Trust Network Access (ZTNA)
**into one cloud platform.**

**traditional Model:**
User -> VPN -> Corporate Network -> Internet
Everyone backhauls traffic to headquarters

**does not focus on secure remote access**.
## SASE Model:
User -> SASE Cloud -> Application

Security and Networking Services are delivered from the cloud

## Why it exists
Companies now have:
- Remote workers
- SaaS applications
- Cloud workloads
- Multiple locations

Sending everything through a corporate VPN is inefficient.
SASE brings security controls closer to the user.

SASE is often discussed alongside Zero Trust—the focus shifts from “Are you on my network?” to “Who are you, and should you be allowed to use this specific resource?”


[[SD-WAN]] with SASE provides secure, scalable cloud-based network architecture but **focuses more on optimization than secure remote access.**

SASE provides secure network connectivity but does not directly address the load-balancing requirements of geographically distributed data centers.




|                           |                             |
| ------------------------- | --------------------------- |
| Traditional VPN           | SASE                        |
| Network-centric           | Identity-centric            |
| Backhaul to HQ            | Cloud-delivered             |
| Trust after connection    | Continuous verification     |
| Broad network access      | Application-specific access |
| Security appliances at HQ | Security services in cloud  |

## Security+ clue

If you see:

> Cloud-delivered security and networking for remote users

Answer:

**SASE**