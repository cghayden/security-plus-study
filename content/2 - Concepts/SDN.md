Software Defined Networking
- Centrally manages network policies, (Centralized management)
- Dynamically routes traffic (Dynamic security policy enforcement)
- Can enforce security controls
- Responds quickly to changing network conditions (Rapid response to threats)
- Is common in cloud environments, (Cloud networking)
- Automation

The SDN controller can:
- Create virtual networks
- Apply firewall rules
- Isolate tenants
- Redirect traffic
- Load balance applications
all through software.

This is one reason cloud environments are so flexible.

SDN separates the control plane from the data plane, allowing centralized management of network traffic and security policies.

Where:
- [[Control Plane]] = decides where traffic should go
-  [[Data Plane]] = actually forwards packets

Traditional networking:
	Router = Control Plane +  Data Plane
	Both live in the device.

SDN:

SDN Controller -> Control Plane
Switches/Routers -> Data Plane

The controller makes decisions; the devices follow instructions.

"SDN allows network administrators to manage network services through the abstraction of lower-level functionality."

Abstraction? ::

Without SDN:
Configure Switch A
Configure Switch B
Configure Router C
Configure Firewall D

With SDN:
Create Policy:"Guests cannot access internal servers"

The SDN controller translates that policy into device-specific configurations.
You manage the network at a higher level.
That's the "abstraction of lower-level functionality."

## Security + tips

### example:
A company needs centralized management of network traffic and security policies across a cloud environment. What technology should it implement?
--> SDN