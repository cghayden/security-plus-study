A web filter examines characteristics of a website, like URL, domain, IP address, content category, and keywords, and uses **Block Rules** based on them to block a site
Block rule uses an if -  then approach

## Centralized Web Filtering
- Implemented typically through a proxy server, centralized web filtering controls and monitors *all inbound and outbound web content*. It can analyze web requests and block access based on Uniform Resource Locators (URLs), Internet Protocol (IP) addresses, content categories, or specific keywords.
- a solution for controlling and monitoring all inbound and outbound web content, analyzing web requests, blocking access based on various criteria, and offering detailed logging and reporting of web activity
- can control and monitor all inbound and outbound web content, it may not offer granular control over web traffic at the individual device level.

## Host based, Agent Based
Agent-based filtering involves installing a software agent on each device. The agent retrieves filtering policies and rules from a centralized server and applies them locally, ensuring policy enforcement even when users are off the corporate network.
or agent based web filtering


## Common test wording traps:

**ACL**
An ACL controls access to resources, but it doesn't specifically describe the filtering decision based on web categories and content.

**URL Scanning**
URL scanning is the *inspection process*.
It identifies characteristics, the first step used to then gather information about the site, then the block rules will determine to filter/block or not
URL scanning doesn't define what happens afterward.

**Reputation**
Reputation is information, not the actual rule.

