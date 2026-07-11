**Data Loss Prevention**

- mediates the copying of tagged data to restrict it to authorized media and services.
and **monitors** statistics for policy violation 
- prevents data breaches by detecting potential data exfiltration transmissions 

A DLP system is designed to:
- Classify/tag sensitive data,  based on rules or patterns
- Identify sensitive data based on tags, rules, or patterns
- Monitor where it is going
- Prevent unauthorized transmission or copying

DOES NOT: capture metadata and network traffic statistics.

For example, a DLP policy might say:
> "Files tagged Confidential may only be copied to approved USB drives and approved cloud storage accounts."
> 
> "files with a string in the format xxx-xx-xxxx cannot be copied, moved, or shared"


DLP dashboards commonly track:
- Number of blocked emails
- Number of attempted USB copies
- Sensitive data transfers
- Users generating violations
- Policy violation trends
### What does "tagged data" mean?

Many DLP solutions integrate with data classification systems.

Examples

| Data                      | Tag          |
| ------------------------- | ------------ |
| Customer SSNs             | Confidential |
| Payroll data              | Restricted   |
| Public marketing material | Public       |

The DLP system uses those tags to decide what actions are allowed.
