# AI-Focused Data Center Research Summary
**Research Date:** January 6, 2026

## Overview
This document summarizes comprehensive research on AI training supercomputers, GPU facilities, and AI-focused data centers globally. The research covers 50+ facilities with detailed specifications including GPU counts, compute capacity, power requirements, and ownership.

## Research Scope

### 1. AI Training Supercomputers
- **NVIDIA DGX SuperPOD facilities**: Reference architecture scales to 2,000+ DGX H100 nodes and thousands of GB200 systems
- **Microsoft Azure AI supercomputers**: Fairwater Wisconsin (1GW) and Atlanta (615MW) connected as AI superfactory
- **Google TPU pods**: v5p (8,960 chips), v7 Ironwood (9,216 chips delivering 42.5 exaFLOPS)
- **Meta AI Research SuperCluster**: 16,000 A100 GPUs achieving 5 exaflops
- **OpenAI Stargate**: $500B program targeting 10GW, flagship Abilene site with 450,000 GB200 GPUs
- **Anthropic AWS Project Rainier**: 500,000+ Trainium2 chips in Indiana
- **xAI Colossus**: 200,000 GPUs (H100/H200/GB200) in Memphis, built in record 122 days

### 2. AI-Focused Cloud Infrastructure
- **CoreWeave**: 32 data centers, 250,000 GPUs total, 470MW active power
- **Lambda Labs**: 7 data centers, targeting 2GW+ by end of decade
- **Crusoe Energy**: Stargate campus (1.2GW), Wyoming campus (1.8GW planned)
- **Applied Digital**: Polaris Forge 1 & 2 in North Dakota (600MW total leased)
- **Voltage Park**: 6 Tier 3+ US data centers, ~24,000 H100 GPUs

### 3. Alternative AI Architectures
- **Cerebras**: Wafer-Scale Engine systems, Condor Galaxy network (16 exaFLOPS across 3 sites)
- **Groq LPU**: Language Processing Units in Saudi Arabia (19,000 LPUs), Norway (129,600 planned)
- **SambaNova RDU**: Sovereign AI clouds in Australia, UK, Germany with 10× lower power (10kW vs 120kW/rack)

### 4. Research & Government Facilities
- **Oak Ridge**: Frontier (37,000 MI250X GPUs, 1.2 exaflops), Lux (2026), Discovery (2028)
- **Argonne**: Aurora (63,744 Intel GPUs, exascale), Polaris (2,240 A100 GPUs)
- **Lawrence Livermore**: El Capitan (43,808 MI300A APUs, world's fastest at 1.742 exaflops)
- **Stanford**: Marlowe (248 H100 GPUs) - highlights academic GPU shortage

## Key Findings

### Power Requirements
- Individual facilities range from 5MW (Stanford) to 2,200MW (AWS Rainier)
- Microsoft Fairwater: 1,000MW in Wisconsin
- OpenAI Stargate program: targeting 10GW total
- xAI Colossus: 300MW (expanding from 150MW)
- Most hyperscale AI facilities: 200-1,000MW range

### GPU Deployment Scale
- **Largest deployments:**
  - AWS Rainier: 500,000 Trainium2 chips
  - OpenAI Stargate Abilene: 450,000 GB200 GPUs
  - Crusoe Wyoming: 400,000 GPUs (planned)
  - Applied Digital: 300,000 GPUs across ND campuses
  - xAI Colossus: 200,000 GPUs (230,000 planned)
  - CoreWeave total fleet: 250,000 GPUs across 32 sites

### Technology Trends
1. **Liquid Cooling**: Industry standard for high-density AI clusters (120-140kW per rack vs traditional 30kW)
2. **Alternative Architectures**: TPUs, Cerebras WSE, Groq LPUs, SambaNova RDUs challenging GPU dominance
3. **Rapid Build Times**: xAI Colossus built in 122 days, Crusoe averaging 6-12 months
4. **Energy Efficiency**: Focus on renewable energy, PUE <1.2, direct liquid cooling
5. **Sovereign AI**: European facilities emphasizing data sovereignty and GDPR compliance

### Capital Investment
- OpenAI Stargate: $500B total program
- AWS Rainier: $11B
- Microsoft Fairwater: $7.3B Wisconsin expansion
- Crusoe Wyoming: $12B
- Applied Digital Polaris Forge 2: $5B
- CoreWeave: Multiple billion-dollar facilities

### Geographic Distribution

**United States Dominance:**
- Texas: Stargate Abilene, Crusoe, CoreWeave, Lambda, xAI Memphis
- North Dakota: Applied Digital (600MW), Crusoe
- Indiana: AWS Rainier (2.2GW)
- Wisconsin: Microsoft Fairwater (1GW)
- Georgia: Microsoft Fairwater Atlanta
- California: Cerebras, Voltage Park, Google, Stanford
- Tennessee: Oak Ridge, xAI Memphis

**International Expansion:**
- **UK**: CoreWeave (Crawley, London), Nscale/Microsoft (Loughton), SambaNova Argyll
- **Norway**: Microsoft/Nscale (52,000 GB300 GPUs), Groq (129,600 LPUs)
- **Saudi Arabia**: Groq Dammam (19,000 LPUs)
- **Australia**: SambaNova SCX sovereign cloud
- **Germany**: SambaNova Infercom
- **Spain**: CoreWeave Barcelona (10,224 H200 GPUs)
- **Finland**: Groq Helsinki
- **Portugal**: Microsoft/Nscale Sines

### Academic vs Industry Gap
Research revealed significant disparity in GPU access:
- **Stanford**: 0.14 GPUs per person (248 H100s)
- **MIT, Caltech, UC Berkeley**: <0.1 GPUs per person
- **Harvard, UW, CMU**: 0.2-0.4 GPUs per person
- **Industry**: Companies like Meta, Google, Microsoft deploy hundreds of thousands of GPUs

NSF's upcoming "Horizon" supercomputer (2025-2026) aims to address this with ~400 PFlop/s capacity.

## Notable Innovations

### Microsoft Fairwater AI Superfactory
Revolutionary design eliminating traditional backup infrastructure (no UPS, no generators), relying on grid reliability. Two-story design with racks in 3D configuration. Over 90% uses sealed, non-evaporative liquid cooling with near-zero water consumption.

### xAI Colossus Build Speed
Record-breaking 122-day construction at repurposed Electrolux factory in Memphis. Doubled from 100,000 to 200,000 GPUs in additional 92 days. Challenges conventional 18-24 month data center timelines.

### AWS Trainium2
Purpose-built AI chips competing with NVIDIA. Project Rainier features 500,000 Trainium2 chips scaling to 1M+ by end of 2025. Deep collaboration between Anthropic and AWS Annapurna Labs on chip optimization.

### Alternative Architecture Efficiency
- **SambaNova RDU**: 10kW per rack vs 120kW for GPUs (12× more efficient)
- **Groq LPU**: Deterministic single-core streaming for real-time inference
- **Cerebras WSE**: Wafer-scale chips with 850,000 cores per chip

## Key Players

### Hyperscalers
- **Microsoft**: Fairwater superfactory, $80B FY2025 AI datacenter spend
- **Amazon/AWS**: Project Rainier, Anthropic partnership
- **Google**: TPU v5p/v7 pods, 1M+ TPU commitment to Anthropic, Meta negotiations
- **Meta**: 16,000 A100 GPU RSC, exploring TPU adoption
- **Oracle**: Stargate partner, Zettascale10 platform

### AI Companies
- **OpenAI**: Stargate program ($500B), Abilene flagship
- **Anthropic**: AWS Rainier (500K Trainium2), Google TPUs, multi-cloud strategy
- **xAI**: Colossus (200K GPUs), Memphis facility

### Infrastructure Specialists
- **CoreWeave**: 250,000 GPUs across 32 facilities, first GB300 deployment
- **Lambda**: "Superintelligence Cloud", 2GW+ target
- **Crusoe**: Energy-first approach, 1.8GW Wyoming campus
- **Applied Digital**: Polaris Forge campuses, 120kW/rack capability
- **Voltage Park**: 24,000 H100 GPU fleet

### Alternative Architecture
- **Cerebras**: WSE-3 systems, Condor Galaxy (36 exaFLOPS target)
- **Groq**: LPU inference, 19K Saudi Arabia, 129K Norway planned
- **SambaNova**: RDU sovereign clouds, 10× energy efficiency

## Data Quality Notes

### High Confidence (0.95)
- Government facilities (ORNL, LLNL, ANL) with public specifications
- Publicly announced partnerships (Microsoft-Nscale, AWS-Anthropic)
- Company press releases with specific GPU counts

### Medium Confidence (0.85)
- Industry reports on CoreWeave fleet size
- Estimated GPU counts based on power capacity
- Planned facilities with announced timelines

### Lower Confidence (0.70)
- Undisclosed locations (Meta RSC, some Google TPU pods)
- Estimated compute capacity from chip specifications
- Future expansion plans subject to change

## Research Limitations

1. **Undisclosed Locations**: Many facilities (Meta RSC, Google TPU pods) have undisclosed specific locations
2. **Proprietary Information**: GPU counts and specifications often estimated from power capacity or architecture
3. **Rapid Changes**: AI infrastructure evolving rapidly, information becomes outdated quickly
4. **Academic Data**: Limited public information on university computing clusters
5. **China Exclusion**: Research focused on US/Europe/accessible regions, excludes Chinese facilities

## Sources

All research compiled from web searches conducted January 6, 2026. Key sources include:

### Company Official Sources
- NVIDIA DGX SuperPOD documentation and blogs
- Microsoft Azure blogs (Fairwater superfactory announcements)
- Google Cloud documentation (TPU specifications)
- OpenAI Stargate announcements
- Company press releases from CoreWeave, Lambda, Crusoe, Applied Digital

### Industry Publications
- Data Center Dynamics
- Data Center Frontier
- HPCwire
- Next Platform
- Tom's Hardware
- ServeTheHome

### Research & Analysis
- Epoch AI data center database
- Dgtl Infra infrastructure analysis
- SemiAnalysis reports
- Academic institution announcements

### News Sources
- CNBC technology coverage
- TechCrunch
- The Official Microsoft Blog
- NVIDIA Newsroom
- Various tech news outlets

## File Output

Research compiled into structured JSON format at:
`/Users/roo/datacenters/data/ai_gpu_facilities_research.json`

Format includes:
- Location data (latitude, longitude, city, country)
- Technical specifications (GPU count, type, compute PFLOPs)
- Infrastructure details (power, cooling, area)
- Ownership and operational status
- Capital costs where available
- Detailed descriptions of capabilities and innovations

## Recommendations for Integration

1. **Merge with existing datacenters.json**: Combine with current dataset, avoiding duplicates
2. **Add is_ai_focused flag**: Mark facilities specifically designed for AI/ML workloads
3. **GPU specifications**: Include gpu_count, gpu_type, compute_pflops fields
4. **Update types.ts**: Ensure DataCenter interface supports all new fields
5. **Visualization enhancements**: Consider special markers/colors for AI-focused facilities
6. **Filter additions**: Add filters for GPU type, AI focus, alternative architectures

## Future Research Opportunities

1. **China AI Infrastructure**: Investigate facilities in China (limited by access)
2. **Emerging Markets**: Track AI datacenter development in India, Southeast Asia, Middle East
3. **Energy Sources**: Detail renewable energy sources and sustainability metrics
4. **Cooling Technologies**: Track adoption of direct-to-chip liquid cooling, immersion cooling
5. **Alternative Architectures**: Monitor adoption of TPU, Cerebras, Groq, SambaNova vs NVIDIA
6. **Academic Computing**: Track NSF Horizon and other university supercomputer projects
7. **Cost Analysis**: Develop $/GPU, $/PFLOP benchmarks across providers
8. **Utilization Metrics**: Research actual utilization rates vs installed capacity

---

**Research Completed:** January 6, 2026
**Total Facilities Documented:** 50+ AI-focused facilities
**Geographic Coverage:** United States, Europe (UK, Norway, Germany, Spain, Portugal, Finland), Middle East (Saudi Arabia), Australia
**Data Points per Facility:** 15-25 fields including technical specs, location, ownership, status, and detailed descriptions
