# The Team
Project Manger

Key Stakeholders
- who has an interest in the projects's success
- who can represent the departments or teams for whom the software is being developed

Communication and engagement within the Team is key

# System Requirements
functional and nonfunctional

## Functional requirements
what the system does, the specific tasks the system will perform
provided by the system or business analyst to the designer

## Non-Functional requirements
how the system will word behind the scenes
also called quality requirements
performance
reliability
maintainability

## establish benchmarks to use throughout the design and implementation to wnsure your solutions satisfy each requirement
- example: all screens will render within 3 seconds of user interaction

# When to Select a Development Environment
Don't choose the platform until your design is complete, so you don't start designing based on requirements and capabilities of the platform

your requirements and design come first

# Give and Take - Considerations in design decisions:

## Bang for your Buck
80/20 rule - 80% of processing comes from 20% of the code
.. 

this means you should focus on issues that will produce the biggest impact

## Accessibility
where to provide *and* constrain access
you must understand your needs and requirements
## Auditing
where and when to output logs
customize activity and error logs
you must understand your auditing needs and requirements

## Design for High Availability
understand your uptime requirements

## Understand your need for scalability

## design for backup
when, where, how, how much,

## design for config management: admin, dev, and user experience

## design for deployment

## Infrastructure as code - IaC
programming steps to configure a system
run prebuilt configuration scripts

**Terraform**

## Design for disaster recovery
built in to the cloud

## Environmental Concerns
power consumption in data centers

## Interoperability
how will you connect your cloud services 
what middleware will you need
security of these connections

## Maintainability
usually, the system maintenance phase of software development is the most costly phase

cohesive independent modules helps code reusability and maintenance

web services - offload the software development, but beware of lock-in

## Performance
= optimize what you have

what is the 20% that will be used 80% of the time?

- reduce use of graphics on key pages
- optimize the graphics file formate for all images
- compress large text blocks before downloading in the browser
- Caching
- fine tune disk and database IO
- minimize network operations as much as you can
- fine tune secure data communication transactions
- identify possible bottlenecks
## Price
cost - upfront and long term

## Privacy
understand your data and privacy needs

## Portability
open source may be less constrictive
what portions of your system depend on specific APIs and external vendors and services

## Reliability, Robustness and Recovery
MTBF
non-disasters... user error, power outage, network outage, etc
single points of failure
## Response Time - UX
## Security
- see chapter 9 
- patching and upgrade
- emplotee vetting
- alerts and response process
- privacy
- jurisdiction of remote data
- multitenancy risks and data wiping
- failure and collapse of providers
- physical

## testability
how will you test
what are your metrics


Test-Driven design--- 
- build test cases, then develop to satisfy

## Usability
UX, DevX
Prototyping

LucidChart
Figma

