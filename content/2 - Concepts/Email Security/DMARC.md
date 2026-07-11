
**Domain-based message authentication Reporting and Conformance** 

[More details on DMARC and Anti-Spam](obsidian://open?vault=CyberSecurity&file=Manuals%20Docs%2FDNS%2FAnti-Spam%20prevention%20and%20detection)

DMARC describes what to do with an email that fails SPF and [[DKIM]].

DMARC checks to define rules for handling messages, such as moving messages to quarantine or spam, rejecting them outright, or tagging the message

The DMARC policy determines if failure results in the email being marked as spam, getting blocked, or being delivered to its intended recipient.


DMARC policies can contain instructions to send reports about emails that pass or fail [[DKIM]] or SPF. Typically, administrators set up reports to be sent to a third-party service that boils them down to a more digestible form, so administrators are not overwhelmed with information. DMARC reports are extremely important because they give administrators the information they need to decide how to adjust their DMARC policies — for instance, if their legitimate emails are failing SPF and [[DKIM]], or if a spammer is trying to send illegitimate emails.


Domains that do not send emails should still have a DMARC record in order to prevent spammers from using the domain. The DMARC record should have a DMARC policy that rejects all emails that fail SPF and [[DKIM]] — which should be all emails sent by that domain.

In other words, if example.com was not configured to send email, all emails would fail SPF and [[DKIM]] and be rejected.