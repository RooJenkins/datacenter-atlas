const fs = require('fs');
const path = require('path');

// Descriptions for the top 20 data centers by power capacity
const descriptions = {
  'Anthropic-Amazon New Carlisle': `AWS Project Rainier in New Carlisle, Indiana represents one of the most ambitious data center projects in history. Announced in April 2024 with an $11 billion investment, this 1,200-acre facility transforms farmland into a cutting-edge AI training center dedicated entirely to powering Anthropic's Claude AI model. The facility became operational in October 2025 after just seven months of construction—going "from cornfields to data centers almost overnight." Currently housing half a million AWS Trainium2 chips with capacity exceeding one million by end of 2025, this represents the deepest infrastructure partnership in the AI industry. The campus will ultimately draw 2.2 gigawatts of power and includes 30 planned buildings, making it the largest capital investment in Indiana's history.`,

  'Switch TAHOE RENO': `Switch's TAHOE RENO campus at The Citadel in the Tahoe Reno Industrial Center represents one of the world's largest and most advanced colocation facilities. Located on 2,000 acres next to Tesla's Gigafactory, the campus features Tahoe Reno 1—a 1.3 million square foot facility claimed to be the world's largest single colocation data center. The complex is designed for 7.2 million square feet total, surrounded by a 20-foot-high solid concrete wall earning its "Citadel" nickname. Switch built the 500-mile SUPERLOOP fiber network connecting to Silicon Valley (4ms latency) and Las Vegas (7ms). The facility operates on 100% renewable energy at 4.9 cents per kWh and was the first multi-tenant provider to achieve a perfect Greenpeace sustainability score.`,

  'Microsoft Fairwater Atlanta': `Microsoft's Fairwater Atlanta, operational since October 2025, is the world's first "planet-scale AI superfactory." Located on a 615-acre campus in Fayetteville, Georgia, this revolutionary facility eliminates traditional backup infrastructure—no UPS systems, no on-site generators—relying instead on Atlanta's exceptionally reliable grid (99.99% uptime). The two-story design places computing racks in three dimensions, minimizing cable lengths for improved latency. Each rack supports 140kW housing up to 72 Blackwell GPUs with 1.8TB of GPU-to-GPU bandwidth. Over 90% operates on a sealed, non-evaporative liquid cooling loop consuming almost zero water, with 172 twenty-foot fans chilling and recirculating water through massive cooling fins.`,

  'Google New Albany': `Google's New Albany data center represents one of the company's most significant Midwest investments. Breaking ground in November 2019 on a 447-acre site in the New Albany International Business Park, Google has invested over $7.2 billion across three Ohio locations. The New Albany site received a 100% real property tax abatement for 15 years and has undergone multiple expansions—$1 billion in 2021, $1.7 billion in 2023, and $2.3 billion more. In 2023, Google partnered with EDP Renewables to create a 500-megawatt community-based energy portfolio. The facility serves as a critical hub for Google's cloud computing, search, and AI infrastructure, with AEP reporting 15 gigawatts of demand from data centers in the region.`,

  'xAI Colossus 1': `xAI's Colossus supercomputer in Memphis stands as one of history's most remarkable data center achievements. Built in just 122 days in an abandoned Electrolux factory, Colossus launched in September 2024 with 100,000 NVIDIA H100 GPUs, becoming the world's largest AI supercomputer. In another 92 days, xAI doubled to 200,000 GPUs. NVIDIA CEO Jensen Huang praised the achievement, calling Elon Musk "singular in his understanding of engineering and construction." The facility uses 35 on-site gas turbines totaling 422 MW capacity and requires one million gallons of water daily. Used to train xAI's Grok AI models, Colossus is expanding with a third building targeting one million GPUs and 2 gigawatts of power.`,

  'Alibaba Zhangbei': `Alibaba Cloud's Zhangbei Data Center in Zhangbei County, Hebei Province represents a $2.86 billion investment transforming a small agricultural town near the Inner Mongolia Plateau. The 165-acre hyperscale facility is one of five Alibaba super data centers that work together during major events like Double 11 shopping festivals. With estimated power capacity of 200-500 MW, the facility is designed to accommodate up to 1 million servers across 52 building modules. Strategically selected for its cold climate and abundant wind and solar power, Zhangbei enables innovative natural cooling for much of the year, significantly reducing carbon footprint while demonstrating Alibaba's commitment to sustainable hyperscale operations in China.`,

  'AWS US-West-2 Oregon': `Amazon Web Services operates extensive data center infrastructure in Oregon's US-West-2 region, primarily in Morrow and Umatilla Counties in eastern Oregon. AWS recently secured over 400 acres in Arlington along the Columbia River, adding to existing facilities in Boardman. The region serves as a critical availability zone for AWS's global cloud infrastructure. AWS reports 95% renewable energy for the US-West region and has implemented innovative water recycling that enables 96% of cooling water to be reused for irrigation by local farmers through separate piping to irrigation canals. The facilities support AWS's AI infrastructure expansion including NVIDIA GB300s and proprietary Trainium chips.`,

  'Amazon Madison Mega Site': `Amazon's Madison County Mississippi project represents a historic $10 billion investment—the largest in state history. Spanning 1,713 acres across two locations (927 acres at the Mega Site off Highway 22 and 786 acres in Ridgeland near Tougaloo College), the development includes approximately 16 buildings each 200,000-300,000 square feet. Expected completion by 2027, the project requires 6,000+ construction workers at peak. Over 75 Mississippi companies are already engaged. Amazon also announced a separate $3 billion AI data center in Vicksburg, Warren County, demonstrating Amazon's deepening commitment to Mississippi as a strategic data center hub.`,

  'Microsoft Boydton Data Center': `Microsoft's Boydton Data Center in Mecklenburg County, Virginia has grown from a small town of 500 residents into a critical East Coast hub for Microsoft's online services since breaking ground in 2010. With over $2 billion invested, the campus has expanded from initial plans to over 2 million square feet. In May 2018, Microsoft purchased 315 megawatts from two Virginia solar projects—the single largest corporate solar purchase in U.S. history at the time. The facility leverages strong fiber connectivity through Mid-Atlantic Broadband Cooperative and benefits from Virginia's data center market, projected to reach 10GW by 2035. Microsoft is pioneering mass timber construction here, reducing embodied carbon by up to 65%.`,

  'OpenAI Stargate Abilene': `The OpenAI Stargate project in Abilene, Texas represents one of history's most ambitious AI infrastructure investments. Announced by President Trump on January 21, 2025 alongside Sam Altman, Larry Ellison, and Masayoshi Son, the $500 billion program positions Abilene as America's AI flagship. The 1,100-acre campus is projected to reach nearly 1 GW by mid-2026, with construction costs of $3-4 billion for this phase. Over 6,400 construction workers are employed. Oracle is in talks to spend $40 billion on 400,000 NVIDIA GB200 GPUs. Five additional Stargate sites were announced in September 2025, bringing total planned capacity to nearly 7 gigawatts and over $400 billion investment.`,

  'xAI Colossus 2': `xAI's Colossus 2 expansion continues the company's unprecedented AI infrastructure buildout in Memphis. Launched in a one-million-square-foot warehouse purchased in March 2025, Colossus 2 adds to the original 200,000 GPU installation. The expansion already has 200 MW operational with plans to scale beyond 1 gigawatt. Combined with the original facility and a planned third building, total capacity is projected to reach 2 gigawatts—enough to power approximately 1.5 million homes. The Memphis facilities use NVIDIA's Spectrum-X Ethernet networking platform to create coherent single clusters for training xAI's Grok large language models at unprecedented scale.`,

  'Google The Dalles': `Google's The Dalles data center holds historical significance as the company's first owned and operated facility, opening in 2006 in Oregon's Columbia River Gorge. The $2.4+ billion investment has grown to over 350,000 square feet on a former aluminum smelter site. In 2024, Google approved a $600 million expansion adding a 290,000 square foot fifth building. The facility uses evaporative cooling, consuming significant water resources. To address sustainability, Google partnered with the City of The Dalles to create an aquifer storage and recovery (ASR) system—an "underground savings account" that stores excess water during wet months. Google achieved 100% renewable energy in 2018 and committed to replenishing 120% of freshwater by 2030.`,

  'Google Council Bluffs': `Google's Council Bluffs campus represents one of the company's largest long-term investments, with over $6.8 billion invested since 2007. Operational since 2009, the facility has grown into two campuses: the original near Lake Manawa and the Southlands facility (opened 2013) with four buildings totaling 2.9 million square feet. Over 900 people are employed across roles including technicians, engineers, and support staff. In 2024, Google committed an additional $7 billion to expand both Council Bluffs and Cedar Rapids facilities for AI and cloud computing. VP Joseph Kava called the facility "truly critical for cloud and artificial intelligence" and "one of the most critical industrial revolutions the world has seen."`,

  'Microsoft Quincy': `Microsoft's Columbia Data Center in Quincy, Washington was established in 2007 and reportedly became the world's largest data center by 2015. Located three hours east of Seattle, the facility leverages hydroelectric power at just 1.9-2.5 cents per kWh from Grant County PUD. The 270-acre campus has grown to over 2 million square feet across multiple buildings. Microsoft pioneered sustainability here, creating the Quincy Water Reuse Utility (QWRU)—Washington's first industrial water reuse facility, over 10 years in development. This treatment facility processes cooling water for reuse by local industries, saving 380 million gallons of potable water annually. Outside air cooling is used nine months per year.`,

  'Alibaba Hangzhou Data Center': `Alibaba Cloud's Hangzhou facilities serve as critical infrastructure near the company's headquarters, supporting massive e-commerce operations and increasingly sophisticated AI workloads. Alibaba has pioneered several innovative cooling technologies including liquid immersion cooling—submerging servers in non-conductive fluids for 70% cooling energy reduction compared to air cooling. AI-driven management systems optimize cooling, power distribution, and workload placement in real-time. As part of China's carbon neutrality push, Alibaba committed to carbon neutrality by 2030, investing heavily in renewable energy and storage. The Hangzhou region supports everything from domestic e-commerce to international cloud customers and large-scale AI model development.`,

  'Meta DeKalb Data Center': `Meta's DeKalb Data Center, completed December 2024, represents one of the company's most advanced hyperscale facilities. Located on a 505-acre campus in DeKalb, Illinois (65 miles west of Chicago), the first H-shaped building encompasses 907,000 square feet. LEED Gold Certified, the facility represents over $1 billion investment and is Meta's 12th U.S. data center. Powered by 100% renewable energy through power purchase agreements, Meta-supported projects added 765 megawatts of new renewable capacity to Illinois's grid. The campus can hold up to five data center buildings for 2.3 million total square feet, creating 200+ permanent jobs and over 1,200 construction jobs.`,

  'Chindata Datong Cluster': `Chindata Group's Taihang Mountain Campus in Datong, Shanxi province opened October 2020 as Asia's largest single hyperscale data center. The facility achieves 100% renewable energy utilization with zero carbon emissions. Initial IT capacity of 50 MW supports AI-based computing with individual server rooms over 18 MW each, designed for 40kW per AI server rack. The campus features self-developed advanced chilled water systems maximizing natural cooling efficiency. In June 2021, Chindata signed China's first zero-carbon digital infrastructure project "PEACH BLOSSOM LAND" with a 15 billion yuan ($2.2 billion) investment agreement for next-generation facilities supporting AI, autonomous driving, and quantum communication.`,

  'Google Pryor': `Google's Pryor Data Center in Mayes County, Oklahoma ranks as the company's second-largest globally. First announced in 2007 and operational since 2011, cumulative investments exceed $4.4 billion. In 2024, Google announced a historic $9 billion Oklahoma investment over two years—the largest single corporate investment in state history—including Pryor expansion and a new Stillwater campus. Google signed PPAs adding over 700 MW of clean capacity including 724 MW of solar from Leeward Energy, with 372 MW located within a mile of the facility. The site employs 800+ positions with advanced AI-optimized cooling and achieves a fleet-wide PUE of 1.09. Google has contributed $3+ million in Oklahoma grants since 2011.`,

  'Google Omaha': `Google's Omaha campus on Blair High Road encompasses approximately four buildings totaling 1,432,280 gross square feet with an investment exceeding $750 million. Combined with nearby Council Bluffs and Papillion facilities, Google operates three major complexes in the Omaha metro area. The data center has created the largest electricity demand spike in OPPD's 77-year history, prompting $2 billion in utility investments to nearly double generating capacity. In 2023, Google invested $1.2 billion in Nebraska infrastructure, building on $2.2 billion previously invested. The Omaha-Council Bluffs metro hosts over 20 data centers from various operators, establishing it as a major U.S. cloud computing hub.`,

  'Google Berkeley County': `Google's Berkeley County data center, opened in 2007 near Goose Creek, South Carolina, has operated for nearly two decades with continuous expansion. In 2023, Google purchased 143 additional acres, and in June 2024 opened a $600 million expansion. Google then announced $1.3 billion for further Berkeley expansion. In September 2024, the company revealed a transformative $3.3 billion investment to establish two new Dorchester County campuses while expanding Berkeley—creating a three-campus Lowcountry cluster. With over 900 permanent jobs, Google's South Carolina operations provided $6.4 billion in economic activity in 2024 alone. The facility demonstrates Google's strategy of building regional hubs rather than isolated facilities.`,
};

// Load all data files and update descriptions
const dataFiles = [
  { path: '../data/epoch_datacenters.json', type: 'epoch' },
  { path: '../data/manual_datacenters.json', type: 'manual' },
  { path: '../data/wikidata_datacenters.json', type: 'wikidata' },
];

let totalUpdated = 0;

dataFiles.forEach(({ path: filePath, type }) => {
  const fullPath = path.join(__dirname, filePath);

  if (!fs.existsSync(fullPath)) {
    console.log(`Skipping ${filePath} (not found)`);
    return;
  }

  const data = JSON.parse(fs.readFileSync(fullPath, 'utf8'));
  let updated = 0;

  data.forEach(dc => {
    const description = descriptions[dc.name];
    if (description) {
      dc.description = description;
      updated++;
      console.log(`Updated: ${dc.name}`);
    }
  });

  if (updated > 0) {
    fs.writeFileSync(fullPath, JSON.stringify(data, null, 2));
    console.log(`\nSaved ${updated} descriptions to ${filePath}`);
    totalUpdated += updated;
  }
});

console.log(`\n===========================================`);
console.log(`Total descriptions added: ${totalUpdated}`);
console.log(`===========================================`);
