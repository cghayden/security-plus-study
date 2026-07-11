## 1. Security Control Categories
- Managerial
- Operational
- Technical
- Physical

You're asking:
> Who or what implements the solution?

| Solution                                    | Category    |
| ------------------------------------------- | ----------- |
| Create a policy prohibiting unsafe browsing | Managerial  |
| Conduct user awareness training             | Operational |
| Deploy a web filtering appliance            | Technical   |

All three address the problem, but from different control categories.
### Managerial
- dictate behavior through *guidelines, policies, and procedures.*
- example: AUP
### Operational
- controls for the human element
- How do we enforce the policies?
- What procedures do employees follow?
- What actions are performed daily to maintain security?
- Think of these as _how the policy gets carried out in practice_.
- implemented through **people and processes**.
- Enabling continuous monitoring to disable abnormal accounts
### Technical
- ACL
- IPS
- IDS
- The security manager would implement a *technical* control in operating systems, software, and security appliances, with examples including an access control list (ACL) or an intrusion prevention system (IPS).

### Physical
- CCTV
- locks

## 2. Functional Type Controls / Control Types

Preventive, Detective, Corrective, Deterrent, Directive, Compensating, Recovery

You're asking:
> What does the control actually do?

| Solution                                  | Functional Type |
| ----------------------------------------- | --------------- |
| Web filter blocks dangerous sites         | Preventive      |
| Logging employee web traffic              | Detective       |
| Written acceptable-use policy             | Directive       |
| Monitoring with disciplinary consequences | Deterrent       |
| Malware cleanup after infection           | Corrective      |
### Preventive Control
- IPS, firewall
-  physically or logically restricts unauthorized access.
- passwords,  physical door locks
### Deterrent Control
- discourages an attacker from attempting an intrusion. 
- may not physically or logically prevent access, but psychologically does
- For example, a warning sign is a deterrent control.
- CCTV
### Detective Control
-  records and identifies any successful or attempted intrusion, 
- may not deter or prevent access,
- Penetration testing
- IDS
- CCTV
### Corrective Control
- actively responds to an incident, fixes it, and prevents it from happening again. 
- Enabling continuous monitoring to disable abnormal accounts
- Antivirus software
### Compensating Control 
-  measures put in place to mitigate the risk of a vulnerability when security teams cannot directly eliminate it or when direct remediation is not immediately possible
- rigorous password complexity and change schedule?
- monitoring
- encryption
- actively restores functionality
### Directive Controls
- **enforce a rule** of behavior, like a policy, standard or SOP
- provide **guidance** and **direction**
- Building access **procedures**
### Recovery Control


## 3. Control Remediation

(This is usually just asking for the specific control itself.)

Examples:
- Acceptable Use Policy
- DNS filtering
- Secure Web Gateway
- Security awareness training
- Browser isolation
- Proxy server
- URL filtering

