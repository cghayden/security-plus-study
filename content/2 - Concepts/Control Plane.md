In networking, a _plane_ is an abstract conception of where certain processes take place. The term is used in the sense of "plane of existence." The two most commonly referenced planes in networking are the control plane and the[[Data Plane]] (also known as the forwarding plane).[^1]
Think of the control plane as being like the stoplights that operate at the intersections of a city. Meanwhile, the data plane (or the forwarding plane) is more like the cars that drive on the roads, stop at the intersections, and obey the stoplights.

The control plane contains the intelligence and decision-making components.
decides how to route the data.

The control plane uses router tables to determine which path the data packets should take through the network.

the part of a network that holds signaling traffic and is responsible for routing decision making

In contrast to the control plane, which determines how packets should be forwarded, the [[Data Plane]] actually forwards the packets. The data plane is also called the forwarding plane. It is the part that carries user data. It is responsible for forwarding the data to its destination, 

the control plane decides how to route the data.

A router is a device that routes data packets based on their destination internet protocol (IP) address. However, the path of the data based on routing tables is the control plane.

[[Policy Engine]] and [[Policy Administrator]] are part of the control plane

- [[Adaptive Identity]]
- Threat scope reduction
- Policy-driven access control

# Example questions
"A network engineer is working on the part of a network that **decides** how to send traffic over the network based on network-level routing tables. The engineer is working on what part of the network?"

[^1]: https://www.cloudflare.com/learning/network-layer/what-is-the-control-plane/
