# Understand the Threats
- Recovery Point Objective - level to which data must be restored
- Recovery Time Objective - the maximum downtime that can occur before the company is able to resume operations
**Developing a disaster recovery plan:**
1. Identify the assets you want to protect and the corresponding risks to those assests
	1. people, places, data
2. risk is the probabilty that an identified threat will occur and the impact of each occurence.
3. find the level of risk acceptance vs. cost to prevent and recover from

# Some threats
Disk Failure
- MTBF Mean Time Between Failure
- Backups, off site
- Tape Backup
- RAID-Protected Storage
	- Redundant Array Independent Disks
	- stores data across several drives

Cheryl is the owner of Cloud Services, Inc.  She is building a new datacenter for her clients in Tampa, FL.  She learns that a hurricane strikes Tampa, FL once every 25 years.  The datacenter will cost $3M to construct.  Should a hurricane strike the datacenter, it will cause $1.25M in damage.  Her insurance company requires her to perform a quantitative analysis as part of her business continuity / disaster recovery plan.  

**Key Terms:**

- Asset Value (AV) = the value of the asset
	- 3M
- Single Loss Expectancy (SLE) = The amount of damage ($) that will occur should a hurricane strike the datacenter (the asset) 
	- 1.25M
- Exposure Factor (EF) = Calculated as percentage of the datacenter that will be damaged
	- SLE / AV = EF
	- 1.25 / 3 = 41.7%
- Annual Rate of Occurrence (ARO) = the number of times _per year_ that a hurricane will strike the datacenter
	- .04 times per year
- Annualized Loss Expectancy (ALE) = the annualized loss expressed as the product of ARO x SLE
	- SLE * ARO = ALE
	- .04 \* 1.25M = $ 50,000
- Actual Cost of Safeguard (ACS) = the cost of the safeguard to mitigate risk
	
- Value of the Safeguard = ALE1 (before safeguard) - ALE2 (after safeguard) - ACS (cost of safeguard)

**Formulas:**
- SLE = AV x EF
- ALE = SLE x ARO
- Value of Safeguard = ALE1 - ALE2 - ACS

**Answer the following questions:**

1. What is the exposure factor for the datacenter due to a hurricane?
	- 41.7%
2. What is the annualized loss expectancy for the datacenter due to a hurricane?
	-  SLE * ARO =  50,000 * .04
3. The insurance company recommends that Cheryl install hurricane ties to secure the roof and prevent wind uplift.  This safeguard would limit the damage to only $150,000 - the cost of a new roof.  It is estimated the safeguard will cost $1,000 annually.  What is the overall value of the safeguard?