Scalability
ability to dynamicaly add or remove resources based on demand

**Pareto Principle - 80/20 Rule**
80% dev time spent on 20% of the code
80% errors in 20% of the code
809% CPU processing time is spent within 20% of the code
80% of system use comes from 20% of the users

- you may not need to optimize all of the code


**Load Balancing**

dedicated load balancing server that distributes the load and requests
how does it decide?
- round-robin
- random algorithm
- judges other servers' capacity and workload

*Ganglia Monitoring* - open source system for Linux to monitor system use

# designing for scalability
somewhere between none and unlimited

**Scaling Up - Vertical**
move to faster or bigger systems, CPU, data storage

**Scaling Out - Horizontal**
re-design to support more CPUs or databases, not more powerful ones
Spread the load ... 
*This is usually more cost effective*

Look for potential bottlenecks in the 20%

Data reads... are static and you can scale the reads horizontally,...
most data interactions are reads

Reduce logging to what you really need

Capacity Planning - based on what you expect for regular usage in an operating time frame

**Scalability and diminishing returns**
at some point, adding resources will not improve performance

**Performance Tuning**
code,
caching,
images,
etc

**Complication is the enemy of scalability**

complexity has inverse relationship with scalability, maintenance and code debt.

if complexity is creeping in, it's worth taking a step back to re-evaluate the design and solutions

Dynatrace - cloud performance monitoring - analytics and visualization

