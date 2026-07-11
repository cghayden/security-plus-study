**Simple Network Management Protocol**


a protocol used to **monitor, manage, and collect information from network devices** such as routers, switches, firewalls, servers, printers, UPS systems, wireless access points, and IoT devices.

Think of it as a standardized way for a management system to ask devices:
- "How much bandwidth are you using?"
- "Is your CPU overloaded?"
- "How many packets have been dropped?"
- "Did an interface go down?"
- "What's your uptime?"

 **SNMP traps** alert notable events in network devices but not patterns in web application traffic.
## SNMP Components

### 1. SNMP Manager
The central monitoring system that polls devices.
### 2. SNMP Agent
Software running on the device (switch, server, printer, etc.) being monitored.
The agent gathers local statistics and responds to SNMP requests.
## Traps and Polling
An **SNMP Trap** is a message that a device sends **on its own initiative** to an SNMP manager when something important happens.
### Polling
Normally, SNMP works like this:
```
Manager --> Device "How are you doing?"
Device --> Manager "Everything is fine."
```
This is called **polling** because the manager keeps asking questions.
### Trap
A trap is different:
```
Device --> Manager "Hey! My interface just went down!"
```
The manager didn't ask. The device decided the event was important enough to report immediately.

#### Why is it called a "trap"?
The name comes from older computing terminology.
*A **trap** is an event that interrupts normal operation because something noteworthy has occurred.*