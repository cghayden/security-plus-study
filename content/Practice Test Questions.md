*A security architect designs a solution to protect the organization’s network from advanced threats and provides granular access controls based on user roles. The organization has a significant volume of TLS-encrypted traffic that needs inspection and wants to integrate the solution with its network directory for role-based content filtering. Which should the security architect consider the MOST appropriate option?*

A Next Generation Firewall ([[2 - Concepts/NGFW]]) with Layer 7 application-aware filtering and intrusion prevention system (IPS) functionality

An [[2 - Concepts/NGFW]] with Layer 7 application-aware filtering and IPS functionality can inspect Transport Layer Security ([[TLS]])-encrypted traffic and integrate with network directories for role-based content filtering, meeting the organization’s requirements.

A standard stateful firewall with Layer 4 filtering provides basic packet filtering but lacks application-aware filtering at Layer 7 or integration with network directories for role-based content filtering.

A [[jump server]] provides secure access to another network segment but lacks advanced threat protection or application-aware filtering required by the organization.

A [[WAF]] protects web applications from targeted attacks but does not offer holistic protection or role-based access controls sought by the organization.

---

*Two organizations plan on forming a partnership to provide systems security services. Onboarding requirements for both sides include a mutual understanding of quality management processes. Which approach BEST meets this requirement?*

Business Partnership Agreement ([[BPA]])

BPAs are commonly used models in IT, such as among partner agreements that large IT companies set up with resellers and solution providers.


An [[NDA]] is an agreement that provides a basis for protecting information assets. NDAs are between companies and employees, between companies and contractors, and between two companies.

An [[SLA]] is a formal agreement that lays out the detailed conditions for how the vendor conducts the service.

An [[MSA]] relates to quality management processes that use quantified analysis methods to determine the effectiveness of a system and may be part of an onboarding requirement.

---

*A network administrator at a large tech company has the task of enhancing the visibility into network traffic patterns in a distributed enterprise network. The administrator wants to implement a solution that captures metadata and statistics about network traffic without recording each frame, with the goal of improving the company’s security measures. Which tool should the administrator consider implementing?*

A [[NetFlow]] collector

The [[NetFlow]] protocol collects and records metadata and statistics about network traffic, providing administrators with insights into traffic patterns.

A vulnerability scanner identifies security weaknesses in the network but does not capture metadata and statistics about network traffic.

A Simple Network Management Protocol ([[SNMP]]) trap alerts administrators of notable events in network devices in real time but does not capture metadata and statistics about network traffic.

A data loss prevention ([[DLP]]) system prevents data breaches by detecting potential data exfiltration transmissions but does not capture metadata and network traffic statistics.


---

*In a multinational corporation, employees across various departments regularly access many cloud-based applications to fulfill their tasks efficiently. The company's security team is grappling with managing user credentials securely and efficiently across these diverse platforms. They are actively looking to improve user authentication and streamline access to these applications while ensuring robust security measures are in place. In this scenario, what technology should the company implement to enable Single Sign-On (SSO) capabilities and ensure secure authentication across its diverse cloud-based applications?*

[[SAML]]
Security Assertion Markup Language

([[SAML]]) enables secure SSO across various applications by exchanging authentication and authorization data between parties through an extensible markup language (XML)-based protocol.

Lightweight Directory Access Protocol ([[LDAP]]) queries and modifies directory services but does not work with SSO or cloud-based application authentication.

Remote authentication dial-in user service ([[RADIUS]]) is primarily utilized for authenticating users in network access scenarios and does not cater to SSO across cloud-based applications.

A virtual private network ([[VPN]]) establishes secure connections between remote networks, but there are no links to enabling SSO or cloud-based application authentication.

---

An [[Embedded System]] performs one or a few dedicated functions, often with real-time computing constraints. Considerations such as real-time response, reliability, power consumption, and resilience to environmental conditions make embedded systems a suitable choice for a drone.

---

A [[simulation]] exercise takes extensive investment and preparation but presents the most real-world scenario to test personnel against. It is the best choice to test a response to an incident.

A [[walkthrough]] is slightly more than a tabletop exercise. This testing scenario allows the running of actual scans and demonstrates some of the capabilities, but it is not the best option.

A [[tabletop]] exercise consists of select personnel discussing what their department would do in the event of an incident. It is not the best means to gauge readiness.

---

*What are the tenets of compliance reporting?*

Internal and external compliance reporting aims to assess and disclose an organization's compliance status but differ in scope, audience, and purpose.

Both internal and external compliance reporting forms promote accountability, transparency, and effective compliance management within organizations.

Compliance with legal and regulatory requirements, industry standards, and internal policies demonstrates confirmation through diligent monitoring of an organization's actions. Compliance monitoring involves conducting thorough investigations and assessments of third parties, such as vendors or business partners, to ensure they comply with relevant regulations.

Automation is vital in compliance monitoring as it streamlines monitoring activities, improves accuracy, and enhances the ability to detect noncompliance or anomalies promptly.

---


*A security analyst at a finance company is working on a new process to secure clients' sensitive data while still allowing its use for statistical analysis. Which method is the analyst considering?*

[[Masking]]
[[Masking]] applies in scenarios where the sensitive aspects of the data are not a requirement, such as testing or statistical analysis. The dataset's utility stays the same while the sensitive information gains protection.


---

*After reading an article online, a concerned business stakeholder wishes to discuss the risk associated with denial of service (DoS) attacks. The stakeholder requests information about the possibilities of an attacker learning about the countermeasures in place. Where would the security analyst look to find this information?*

The [[Risk Register]] shows risk assessment results in a comprehensible format. Information in the register includes impact, likelihood ratings, date of identification, description, countermeasures, owner/route for escalation, and status.

The [[risk heat map]] is a graphical table indicating the likelihood and impact of risk factors identified. The heat map alone does not include countermeasures.

Regulations affect [[risk posture]] but do not include specifics related to specific risks or a company. Regulations include requirements to deploy security controls and make demonstrable efforts to reduce risk.

An RCA is a process that identifies risks and assesses control effectiveness intended to mitigate those risks. This process does not define countermeasures used when a company finds a risk.

---

*A security compliance manager at a large manufacturing company is investigating noncompliance incidents related to baseline security configurations across various hosts. The focus is identifying missing patches, understanding historical vulnerabilities, and assessing host configuration. The manager needs to differentiate between remediated and unremediated vulnerabilities and correlate the findings with the date of the last scan. What approach would BEST provide the required information for this investigation?*

Utilizing vulnerability scans and retrieving logs from a Security Event and Incident Management ([[SIEM]])

Utilizing vulnerability scans and retrieving logs from a System Information and Event Management ([[SIEM]]) would detect missing patches and noncompliance with baseline security configurations. The SIEM's ability to retrieve a list of logs for each host, with the date of the last scan, aligns with the investigation's objectives.

Inspecting operating system (OS)-specific security logs and automated reports may provide general security information but need a detailed understanding of missing patches, noncompliance, and remediation status related to baseline configurations.

---

[[Automation]] and [[orchestration]], also known as a workforce multiplier, enhances efficiency by quickly and consistently performing on enabling repetitive tasks, reduces the burden on security teams, and minimizes the likelihood of human error.

---

*An organization's IT security team has discovered that a recent software update, unknowingly deployed, contained a zero-day exploit. This vulnerability has now made the company's systems susceptible to potential unauthorized access. Which of the following immediate actions should the security team execute to manage this zero-day exploit situation?*

Isolate the impacted systems and apply a patch or remediation strategy.

Isolating the impacted systems and applying a patch or remediation strategy helps contain the threat and initiates remediation processes.


