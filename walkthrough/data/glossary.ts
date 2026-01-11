export interface GlossaryTerm {
  term: string;
  definition: string;
  category: string;
  relatedTerms?: string[];
}

export const glossaryCategories = [
  'All',
  'Infrastructure',
  'Cooling',
  'Power',
  'Certification',
  'Commercial',
  'Network',
] as const;

export const glossaryTerms: GlossaryTerm[] = [
  // Infrastructure
  {
    term: 'PUE',
    definition: 'Power Usage Effectiveness measures the efficiency of a data center by comparing total facility power to IT equipment power. A PUE of 1.0 would be perfect efficiency, while typical data centers range from 1.2 to 2.0. Lower PUE values indicate better energy efficiency and reduced operational costs.',
    category: 'Infrastructure',
    relatedTerms: ['WUE', 'DCIM', 'Energy Efficiency'],
  },
  {
    term: 'WUE',
    definition: 'Water Usage Effectiveness measures how efficiently a data center uses water for cooling and other operations. It is calculated as annual water usage divided by IT equipment energy. WUE is increasingly important as sustainability becomes a priority in data center design and operation.',
    category: 'Infrastructure',
    relatedTerms: ['PUE', 'Cooling Tower', 'Sustainability'],
  },
  {
    term: 'UPS',
    definition: 'Uninterruptible Power Supply provides emergency power to critical loads when the main power source fails. UPS systems typically use batteries or flywheels to bridge the gap until generators start. They also condition power to protect sensitive IT equipment from voltage fluctuations and surges.',
    category: 'Infrastructure',
    relatedTerms: ['Generator', 'PDU', 'N+1 Redundancy'],
  },
  {
    term: 'PDU',
    definition: 'Power Distribution Unit distributes electric power to servers and networking equipment within racks. Modern PDUs often include monitoring capabilities, remote switching, and environmental sensors. They can be basic (simple power strips) or intelligent (with network connectivity and monitoring).',
    category: 'Infrastructure',
    relatedTerms: ['UPS', 'ATS', 'Power Monitoring'],
  },
  {
    term: 'CRAH',
    definition: 'Computer Room Air Handler uses chilled water to cool air that is then circulated through the data center. CRAHs are more energy-efficient than CRACs because they leverage centralized chillers. They typically provide better humidity control and are quieter than CRAC units.',
    category: 'Infrastructure',
    relatedTerms: ['CRAC', 'Hot Aisle', 'Cold Aisle', 'In-Row Cooling'],
  },
  {
    term: 'CRAC',
    definition: 'Computer Room Air Conditioner uses a refrigeration cycle to cool air directly within the data center space. CRACs are self-contained units that don\'t require a separate chiller system. While less efficient than CRAHs, they offer simpler installation and independent operation.',
    category: 'Infrastructure',
    relatedTerms: ['CRAH', 'DX Cooling', 'Refrigerant'],
  },
  {
    term: 'CDU',
    definition: 'Coolant Distribution Unit manages and distributes liquid coolant to servers and IT equipment in liquid cooling systems. CDUs monitor temperature, flow rates, and pressure while providing heat rejection to facility cooling infrastructure. They are essential for direct-to-chip and immersion cooling deployments.',
    category: 'Infrastructure',
    relatedTerms: ['Direct-to-Chip', 'Immersion Cooling', 'Liquid Cooling'],
  },
  {
    term: 'ATS',
    definition: 'Automatic Transfer Switch automatically switches electrical load between primary and secondary power sources during outages. ATS units can transfer in milliseconds to prevent disruption to critical loads. They are a key component in redundant power architectures and often work in conjunction with UPS systems.',
    category: 'Infrastructure',
    relatedTerms: ['UPS', 'Generator', '2N Redundancy'],
  },
  {
    term: 'DCIM',
    definition: 'Data Center Infrastructure Management software provides centralized monitoring and management of data center assets, power, cooling, and space. DCIM tools help optimize resource utilization, plan capacity, and track energy efficiency metrics like PUE. Modern DCIM platforms often include predictive analytics and AI-driven optimization.',
    category: 'Infrastructure',
    relatedTerms: ['PUE', 'BMS', 'Asset Management'],
  },
  {
    term: 'BMS',
    definition: 'Building Management System controls and monitors mechanical and electrical equipment including HVAC, lighting, and security. In data centers, BMS integrates with DCIM to provide holistic facility management. It enables automation, energy optimization, and centralized control of building systems.',
    category: 'Infrastructure',
    relatedTerms: ['DCIM', 'CRAH', 'Energy Management'],
  },

  // Cooling
  {
    term: 'Hot Aisle',
    definition: 'Hot Aisle is the space between two rows of server racks where heated exhaust air is expelled from equipment. This arrangement, combined with cold aisles, creates an efficient airflow pattern. Hot aisle containment systems capture and direct this warm air back to cooling units, improving efficiency.',
    category: 'Cooling',
    relatedTerms: ['Cold Aisle', 'Containment', 'Airflow Management'],
  },
  {
    term: 'Cold Aisle',
    definition: 'Cold Aisle is the space between two rows of server racks where cool supply air is delivered to equipment intakes. Proper cold aisle design ensures uniform temperature distribution and prevents hot spots. Cold aisle containment prevents mixing of hot and cold air streams, significantly improving cooling efficiency.',
    category: 'Cooling',
    relatedTerms: ['Hot Aisle', 'Containment', 'CRAH'],
  },
  {
    term: 'Raised Floor',
    definition: 'Raised Floor is an elevated flooring system that creates a plenum for airflow distribution and cable management beneath the data center floor. Cold air is typically delivered through perforated floor tiles in cold aisles. The underfloor space also provides flexibility for power and network cabling infrastructure.',
    category: 'Cooling',
    relatedTerms: ['Cold Aisle', 'Plenum', 'Airflow'],
  },
  {
    term: 'In-Row Cooling',
    definition: 'In-Row Cooling units are placed directly within server rows to provide targeted, close-coupled cooling. This approach reduces air travel distance, improves efficiency, and enables higher density deployments. In-row units are particularly effective for high-heat-density areas and can respond quickly to thermal changes.',
    category: 'Cooling',
    relatedTerms: ['CRAH', 'Hot Aisle', 'High Density'],
  },
  {
    term: 'Economizer',
    definition: 'Economizer systems use outside air or evaporative cooling to reduce or eliminate mechanical cooling when ambient conditions permit. Air-side economizers bring in cool outside air directly, while water-side economizers use cooling towers to chill water without running chillers. Economizers can significantly reduce energy consumption in suitable climates.',
    category: 'Cooling',
    relatedTerms: ['Free Cooling', 'PUE', 'Energy Efficiency'],
  },
  {
    term: 'Direct-to-Chip',
    definition: 'Direct-to-Chip cooling delivers liquid coolant directly to heat-generating processors through cold plates mounted on CPUs and GPUs. This highly efficient approach removes heat at the source before it enters the air stream. It enables much higher power densities than air cooling and is essential for modern AI and HPC workloads.',
    category: 'Cooling',
    relatedTerms: ['CDU', 'Liquid Cooling', 'Cold Plate', 'GPU'],
  },
  {
    term: 'Immersion Cooling',
    definition: 'Immersion Cooling submerges IT hardware in thermally conductive dielectric liquid that directly absorbs heat from components. This approach eliminates the need for traditional air cooling, enables extreme density, and dramatically reduces energy consumption. Single-phase and two-phase immersion systems offer different thermal performance characteristics.',
    category: 'Cooling',
    relatedTerms: ['CDU', 'Liquid Cooling', 'Dielectric Fluid'],
  },
  {
    term: 'CFD',
    definition: 'Computational Fluid Dynamics uses numerical analysis to model and predict airflow and heat transfer in data centers. CFD simulations help optimize cooling infrastructure placement, identify hot spots, and validate design changes before implementation. Modern DCIM platforms increasingly incorporate real-time CFD for dynamic optimization.',
    category: 'Cooling',
    relatedTerms: ['DCIM', 'Airflow Management', 'Thermal Modeling'],
  },
  {
    term: 'Containment',
    definition: 'Containment systems physically separate hot and cold air streams to prevent mixing and improve cooling efficiency. Hot aisle containment (HAC) encloses the hot aisle, while cold aisle containment (CAC) encloses the cold aisle. Proper containment can reduce cooling energy by 20-40% and eliminate hot spots.',
    category: 'Cooling',
    relatedTerms: ['Hot Aisle', 'Cold Aisle', 'Energy Efficiency'],
  },
  {
    term: 'Chiller',
    definition: 'Chiller is a refrigeration system that removes heat from water or other fluids to provide cooling. Air-cooled chillers reject heat directly to the atmosphere, while water-cooled chillers use cooling towers. Chillers are central to many data center cooling architectures, feeding CRAH units or direct liquid cooling systems.',
    category: 'Cooling',
    relatedTerms: ['CRAH', 'Cooling Tower', 'CDU'],
  },
  {
    term: 'Cooling Tower',
    definition: 'Cooling Tower rejects heat from chilled water systems to the atmosphere through evaporation and convection. Open towers provide better efficiency but require water treatment, while closed towers minimize water use. Cooling towers are critical for achieving low PUE in climates that support evaporative cooling.',
    category: 'Cooling',
    relatedTerms: ['Chiller', 'WUE', 'Evaporative Cooling'],
  },
  {
    term: 'Free Cooling',
    definition: 'Free Cooling leverages outside air or ambient conditions to cool the data center without mechanical refrigeration. This can include airside economizers, waterside economizers, or direct ambient cooling. Free cooling hours directly correlate with PUE improvements and operational cost savings.',
    category: 'Cooling',
    relatedTerms: ['Economizer', 'PUE', 'Energy Efficiency'],
  },

  // Power
  {
    term: 'Utility Feed',
    definition: 'Utility Feed is the primary electrical supply from the local power grid to the data center. Most facilities have redundant utility feeds from different substations or grid segments to ensure reliability. The voltage level of utility feeds (typically medium voltage) determines the need for on-site transformation and distribution equipment.',
    category: 'Power',
    relatedTerms: ['Substation', 'Medium Voltage', 'Grid Connection'],
  },
  {
    term: 'Substation',
    definition: 'Substation transforms high-voltage electricity from the utility grid to medium voltage levels used by the data center. Substations include transformers, switchgear, and protection equipment. For large facilities, multiple substations may be required, and they represent a significant capital investment and lead time item.',
    category: 'Power',
    relatedTerms: ['Utility Feed', 'Medium Voltage', 'Transformer'],
  },
  {
    term: 'Medium Voltage',
    definition: 'Medium Voltage electrical systems typically operate at 1kV to 35kV and are used for primary distribution within large data centers. MV distribution reduces copper costs and voltage drop over long distances. Transformation to low voltage happens closer to IT loads through distributed transformers.',
    category: 'Power',
    relatedTerms: ['Substation', 'Transformer', 'Distribution'],
  },
  {
    term: 'Generator',
    definition: 'Generator provides backup power during extended utility outages, typically running on diesel, natural gas, or alternative fuels. Generators start automatically during power failures and can run for days or weeks with proper fuel supply. N+1 or 2N generator configurations provide redundancy for critical facilities.',
    category: 'Power',
    relatedTerms: ['UPS', 'Fuel Storage', 'N+1 Redundancy', 'ATS'],
  },
  {
    term: 'Fuel Storage',
    definition: 'Fuel Storage tanks hold diesel or other fuels to power backup generators during extended outages. Capacity typically ranges from 24 to 96 hours of runtime at full load. Regular testing, fuel rotation, and environmental compliance are essential maintenance requirements for fuel storage systems.',
    category: 'Power',
    relatedTerms: ['Generator', 'Runtime', 'Emergency Power'],
  },
  {
    term: 'N+1 Redundancy',
    definition: 'N+1 Redundancy provides one extra component beyond the minimum required to handle the load, ensuring operation continues if one unit fails. This approach balances reliability with cost efficiency. Common in UPS, generator, and cooling systems, N+1 offers protection against single points of failure.',
    category: 'Power',
    relatedTerms: ['2N Redundancy', 'UPS', 'Generator', 'Availability'],
  },
  {
    term: '2N Redundancy',
    definition: '2N Redundancy duplicates the entire power path from utility to IT load, providing two fully independent systems each capable of handling 100% of the load. This architecture offers the highest availability but at approximately double the capital cost. 2N is standard for Tier IV data centers.',
    category: 'Power',
    relatedTerms: ['N+1 Redundancy', 'Tier IV', 'UPS', 'Availability'],
  },
  {
    term: 'STS',
    definition: 'Static Transfer Switch provides seamless transfer between two power sources without interruption, using solid-state electronics rather than mechanical switching. STS units can transfer in microseconds, protecting sensitive loads. They are essential for dual-corded servers and 2N power architectures.',
    category: 'Power',
    relatedTerms: ['ATS', '2N Redundancy', 'Dual-Corded'],
  },
  {
    term: 'Dual-Corded',
    definition: 'Dual-Corded equipment has two power supplies, each connected to independent power sources, providing redundancy at the device level. If one power source fails, the other maintains operation without interruption. This configuration is essential for high-availability deployments and required in 2N architectures.',
    category: 'Power',
    relatedTerms: ['2N Redundancy', 'STS', 'High Availability'],
  },
  {
    term: 'Transformer',
    definition: 'Transformer steps voltage up or down to appropriate levels for different parts of the electrical distribution system. Data centers use multiple transformer stages from medium voltage to low voltage. Transformer efficiency, impedance, and cooling method affect overall power quality and reliability.',
    category: 'Power',
    relatedTerms: ['Medium Voltage', 'Substation', 'Distribution'],
  },
  {
    term: 'Switchgear',
    definition: 'Switchgear is electrical equipment used to control, protect, and isolate electrical circuits and equipment. It includes circuit breakers, fuses, and switches at various voltage levels. Proper switchgear design and maintenance are critical for safety, reliability, and ability to perform maintenance without downtime.',
    category: 'Power',
    relatedTerms: ['Circuit Breaker', 'Medium Voltage', 'Distribution'],
  },

  // Certification
  {
    term: 'Tier I',
    definition: 'Tier I data centers have a single path for power and cooling with no redundant components, providing 99.671% availability. Planned maintenance requires full shutdown. Basic capacity includes UPS and one distribution path. Tier I is suitable for small businesses with tolerance for some downtime.',
    category: 'Certification',
    relatedTerms: ['Tier II', 'Uptime Institute', 'Availability'],
  },
  {
    term: 'Tier II',
    definition: 'Tier II data centers have a single power and cooling path with redundant components (N+1), providing 99.741% availability. Planned maintenance still requires shutdown, but redundant components reduce risk of disruptions. Raised floor and UPS systems are standard in Tier II facilities.',
    category: 'Certification',
    relatedTerms: ['Tier I', 'Tier III', 'N+1 Redundancy'],
  },
  {
    term: 'Tier III',
    definition: 'Tier III data centers have multiple power and cooling paths with N+1 redundancy, providing 99.982% availability and concurrently maintainable infrastructure. Any component can be removed for maintenance without impacting IT operations. Tier III requires dual-powered equipment and redundant distribution paths.',
    category: 'Certification',
    relatedTerms: ['Tier II', 'Tier IV', 'Concurrent Maintainability'],
  },
  {
    term: 'Tier IV',
    definition: 'Tier IV data centers have multiple active power and cooling paths with 2N or 2N+1 redundancy, providing 99.995% availability and fault tolerance. The facility can sustain any single infrastructure failure without impacting IT operations. Tier IV is the highest certification level and requires significant capital investment.',
    category: 'Certification',
    relatedTerms: ['Tier III', '2N Redundancy', 'Fault Tolerant'],
  },
  {
    term: 'TIA-942',
    definition: 'TIA-942 is a telecommunications standard that specifies requirements for data center infrastructure, including architecture, electrical, mechanical, and telecommunications. It defines four rated tiers similar to Uptime Institute classifications. TIA-942 addresses site location, architecture, electrical systems, mechanical systems, telecommunications, and security.',
    category: 'Certification',
    relatedTerms: ['Tier Rating', 'Standards', 'Design Certification'],
  },
  {
    term: 'LEED',
    definition: 'Leadership in Energy and Environmental Design is a green building certification program focusing on sustainable design, construction, and operation. LEED-certified data centers demonstrate commitment to energy efficiency, water conservation, and environmental responsibility. Points are awarded across several categories including energy, water, materials, and innovation.',
    category: 'Certification',
    relatedTerms: ['Sustainability', 'PUE', 'WUE', 'Green Building'],
  },
  {
    term: 'ISO 27001',
    definition: 'ISO 27001 is an international standard for information security management systems, providing a framework for protecting sensitive data. Compliance demonstrates systematic approach to managing company and customer data. Regular audits verify security controls, risk management processes, and continuous improvement practices.',
    category: 'Certification',
    relatedTerms: ['SOC 2', 'Security', 'Compliance'],
  },
  {
    term: 'SOC 2',
    definition: 'Service Organization Control 2 is an auditing standard for service providers storing customer data in the cloud, focusing on security, availability, processing integrity, confidentiality, and privacy. SOC 2 Type II reports provide evidence of controls operating effectively over time. This certification is increasingly required by enterprise customers.',
    category: 'Certification',
    relatedTerms: ['ISO 27001', 'Compliance', 'Security Audit'],
  },
  {
    term: 'PCI DSS',
    definition: 'Payment Card Industry Data Security Standard is required for organizations handling credit card data, specifying security measures to protect cardholder information. Compliance requires network security, encryption, access controls, monitoring, and regular testing. Data centers hosting payment processing must maintain strict PCI DSS compliance.',
    category: 'Certification',
    relatedTerms: ['Compliance', 'Security', 'ISO 27001'],
  },
  {
    term: 'HIPAA',
    definition: 'Health Insurance Portability and Accountability Act establishes standards for protecting sensitive patient health information. Data centers hosting healthcare data must implement physical, network, and process security measures. HIPAA compliance requires regular risk assessments, business associate agreements, and breach notification procedures.',
    category: 'Certification',
    relatedTerms: ['Compliance', 'Security', 'Protected Health Information'],
  },

  // Commercial
  {
    term: 'Colocation',
    definition: 'Colocation is a service where customers rent rack space, power, and cooling in a shared data center facility. Providers manage the building infrastructure while customers maintain their own servers and equipment. Colocation offers flexibility, scalability, and shared cost of high-quality infrastructure.',
    category: 'Commercial',
    relatedTerms: ['Wholesale', 'Retail', 'Cage', 'Cross-Connect'],
  },
  {
    term: 'Wholesale',
    definition: 'Wholesale data center services provide large blocks of space (typically 1MW+) with basic infrastructure to single tenants. Customers typically deploy their own IT infrastructure and may customize aspects of the space. Wholesale offers economies of scale and control but requires significant commitment and capital investment.',
    category: 'Commercial',
    relatedTerms: ['Colocation', 'Build-to-Suit', 'Shell & Core'],
  },
  {
    term: 'Retail',
    definition: 'Retail colocation provides smaller increments of space (cabinets, cages, or suites) with full infrastructure services. Retail customers benefit from flexible terms, lower initial investment, and comprehensive SLAs. Pricing is typically higher per kW than wholesale but includes more services and flexibility.',
    category: 'Commercial',
    relatedTerms: ['Colocation', 'Wholesale', 'Cabinet', 'SLA'],
  },
  {
    term: 'Build-to-Suit',
    definition: 'Build-to-Suit data centers are custom-designed and constructed to meet specific customer requirements. The provider builds the facility based on customer specifications, often with long-term lease commitments. This approach offers maximum customization but requires longer lead times and larger commitments than standard colocation.',
    category: 'Commercial',
    relatedTerms: ['Wholesale', 'Turn-Key', 'Hyperscale'],
  },
  {
    term: 'Shell & Core',
    definition: 'Shell & Core describes a data center delivered with building structure, power, and cooling infrastructure but no IT fit-out. Customers complete the white space build-out with their own specifications for racks, cabling, and supplemental cooling. This approach offers flexibility and control over the final environment.',
    category: 'Commercial',
    relatedTerms: ['Wholesale', 'White Space', 'Build-to-Suit'],
  },
  {
    term: 'Turn-Key',
    definition: 'Turn-Key data centers are delivered fully built-out and ready for immediate IT equipment installation. All infrastructure including racks, cable trays, containment, and monitoring is pre-installed. This approach minimizes customer effort and time to deployment but offers less customization than shell & core.',
    category: 'Commercial',
    relatedTerms: ['Build-to-Suit', 'Retail', 'Colocation'],
  },
  {
    term: 'CapEx',
    definition: 'Capital Expenditure represents upfront investment in physical assets like buildings, generators, and cooling systems. CapEx is depreciated over the asset lifetime and represents ownership of infrastructure. Build vs. lease decisions often weigh CapEx requirements against operational flexibility.',
    category: 'Commercial',
    relatedTerms: ['OpEx', 'TCO', 'ROI'],
  },
  {
    term: 'OpEx',
    definition: 'Operating Expenditure represents ongoing costs like power, cooling, maintenance, and staff. OpEx appears on P&L statements as immediate expenses rather than depreciated assets. Colocation converts infrastructure CapEx to OpEx, improving cash flow but potentially increasing long-term costs.',
    category: 'Commercial',
    relatedTerms: ['CapEx', 'TCO', 'Colocation'],
  },
  {
    term: 'SLA',
    definition: 'Service Level Agreement defines guaranteed uptime, performance metrics, and remedies for failures. Typical data center SLAs cover power availability (99.9%+), cooling, network connectivity, and response times. Financial credits or penalties are tied to SLA performance, making them critical contract terms.',
    category: 'Commercial',
    relatedTerms: ['Uptime', 'Availability', 'Retail'],
  },
  {
    term: 'Hyperscale',
    definition: 'Hyperscale data centers are massive facilities (typically 10MW+) designed for cloud and internet service providers requiring vast compute resources. They prioritize efficiency, automation, and scalability over redundancy at the facility level. Hyperscalers build application-level resilience rather than relying solely on infrastructure redundancy.',
    category: 'Commercial',
    relatedTerms: ['Cloud', 'Wholesale', 'Mega Data Center'],
  },
  {
    term: 'Edge',
    definition: 'Edge data centers are smaller facilities deployed closer to end users to reduce latency and improve performance. They support applications like 5G, IoT, and content delivery requiring low latency. Edge facilities typically prioritize location and speed over scale and may accept lower redundancy levels.',
    category: 'Commercial',
    relatedTerms: ['Latency', '5G', 'CDN', 'Distributed Computing'],
  },
  {
    term: 'White Space',
    definition: 'White Space refers to the area within a data center where IT equipment is installed and operated. This is distinct from support space for mechanical, electrical, and administrative functions. White space efficiency (ratio of white space to total building area) impacts overall facility economics.',
    category: 'Commercial',
    relatedTerms: ['Raised Floor', 'Shell & Core', 'Data Hall'],
  },

  // Network
  {
    term: 'Carrier Neutral',
    definition: 'Carrier Neutral facilities allow customers to choose from multiple telecommunications and internet service providers without restrictions. This prevents vendor lock-in and enables competitive pricing. Carrier neutrality is a key value proposition for colocation providers and enhances network resilience through diverse connectivity options.',
    category: 'Network',
    relatedTerms: ['Meet-Me Room', 'Interconnection', 'Telco'],
  },
  {
    term: 'Meet-Me Room',
    definition: 'Meet-Me Room (MMR) is a secure space where telecommunications carriers and networks interconnect with each other and with customer equipment. MMRs contain carrier demarcation points, cross-connect fields, and network equipment. The number and quality of carriers in an MMR directly impacts connectivity options and costs.',
    category: 'Network',
    relatedTerms: ['Carrier Neutral', 'Cross-Connect', 'Interconnection'],
  },
  {
    term: 'Cross-Connect',
    definition: 'Cross-Connect is a physical cable connecting customer equipment to network carriers or to other customers within the same facility. Cross-connects enable network redundancy, private interconnection, and access to internet exchanges. Monthly recurring charges for cross-connects can be significant in highly connected environments.',
    category: 'Network',
    relatedTerms: ['Meet-Me Room', 'Interconnection', 'Fiber'],
  },
  {
    term: 'Dark Fiber',
    definition: 'Dark Fiber is unused optical fiber infrastructure without active electronics, leased for customers to deploy their own transmission equipment. This provides maximum control over bandwidth, protocols, and encryption. Dark fiber requires significant technical expertise and capital investment but offers lowest long-term cost for high-bandwidth requirements.',
    category: 'Network',
    relatedTerms: ['Fiber', 'Lit Fiber', 'Long Haul'],
  },
  {
    term: 'Latency',
    definition: 'Latency is the time delay in transmitting data between two points, typically measured in milliseconds. Lower latency improves application performance, especially for real-time applications like trading, gaming, and video conferencing. Geographic distance, routing, and network equipment all contribute to total latency.',
    category: 'Network',
    relatedTerms: ['Edge', 'Round-Trip Time', 'Network Performance'],
  },
  {
    term: 'Internet Exchange',
    definition: 'Internet Exchange Point (IXP) is a network facility where multiple internet service providers peer directly to exchange traffic. IXPs reduce latency, improve performance, and lower transit costs. Proximity to major IXPs is a key site selection criterion for many data center customers.',
    category: 'Network',
    relatedTerms: ['Peering', 'Meet-Me Room', 'BGP'],
  },
  {
    term: 'Peering',
    definition: 'Peering is the direct exchange of traffic between two networks without payment, typically at internet exchanges or through private interconnection. Peering reduces transit costs, improves performance, and increases network resilience. Major content providers and networks maintain extensive peering relationships.',
    category: 'Network',
    relatedTerms: ['Internet Exchange', 'BGP', 'Transit'],
  },
  {
    term: 'BGP',
    definition: 'Border Gateway Protocol is the routing protocol used to exchange routing information between autonomous systems on the internet. BGP enables redundant connectivity, load balancing, and traffic engineering. Proper BGP configuration is essential for network resilience and performance optimization.',
    category: 'Network',
    relatedTerms: ['Peering', 'AS Number', 'Routing'],
  },
  {
    term: 'Bandwidth',
    definition: 'Bandwidth is the maximum data transfer rate of a network connection, typically measured in Mbps or Gbps. Adequate bandwidth is essential for performance, and many applications require both high bandwidth and low latency. Bandwidth costs vary significantly by location and provider.',
    category: 'Network',
    relatedTerms: ['Throughput', 'Burstable', 'Committed'],
  },
  {
    term: 'DDoS Protection',
    definition: 'Distributed Denial of Service protection detects and mitigates attacks attempting to overwhelm systems with traffic. Protection can be provided at the network edge, through cloud scrubbing services, or via on-premise appliances. Multi-layered DDoS protection is essential for maintaining availability of internet-facing services.',
    category: 'Network',
    relatedTerms: ['Security', 'Firewall', 'WAF'],
  },
  {
    term: 'MPLS',
    definition: 'Multi-Protocol Label Switching is a routing technique that directs data based on short path labels rather than network addresses. MPLS enables private networks, quality of service guarantees, and traffic engineering. While newer SD-WAN technologies are gaining ground, MPLS remains important for enterprise connectivity.',
    category: 'Network',
    relatedTerms: ['SD-WAN', 'WAN', 'Private Network'],
  },
  {
    term: 'SD-WAN',
    definition: 'Software-Defined Wide Area Network uses software to control network connectivity and management across geographically distributed locations. SD-WAN enables use of multiple connection types including internet, MPLS, and LTE while providing central management and policy control. This technology reduces costs while improving performance and flexibility.',
    category: 'Network',
    relatedTerms: ['MPLS', 'WAN', 'Network Virtualization'],
  },
];
