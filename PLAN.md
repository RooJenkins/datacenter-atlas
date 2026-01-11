# Global Data Center Atlas - Project Plan

## Executive Summary

Build a comprehensive 3D globe visualization of all global data centers (operational, under construction, and planned) with detailed ownership and infrastructure data. The visualization will use **react-globe.gl** (similar to the GitHub homepage globe) with a PostgreSQL/Supabase backend for storing facility data.

---

## Part 1: Data Sources Analysis

### Tier 1: Open/Free Data Sources (Highest Priority)

| Source | Coverage | Format | Access | Records |
|--------|----------|--------|--------|---------|
| **Epoch AI Frontier Data Centers** | US (AI/hyperscale) | CSV, GeoJSON | Free download | ~100+ large facilities |
| **IM3 Data Center Atlas (OSTI)** | US | GeoPackage, CSV | Free download | 1000+ facilities |
| **OpenStreetMap** | Global | Overpass API | Free API | ~5000+ tagged facilities |
| **Wikidata** | Global | SPARQL | Free API | ~500+ entities |
| **Overture Maps Buildings** | Global | Parquet | Free download | 2.3B buildings (needs filtering) |

### Tier 2: Commercial/Licensed Data Sources

| Source | Coverage | Records | Licensing |
|--------|----------|---------|-----------|
| **451 Research/S&P Global** | Global | 12,960+ | Commercial subscription |
| **DataCenterMap.com** | Global | 5000+ | Free exports available (CSV, GeoJSON, KMZ) |
| **Cloudscene** | Global | 11,400+ vendors | API planned, contact for access |
| **Baxtel** | Global | 8,000+ | Blocks scrapers (robots.txt) |
| **Datacenters.com** | Global | 8,346+ | Contact for API |
| **Industrial Info Resources** | Global | Unknown | Commercial |

### Tier 3: Supplementary/Research Sources

| Source | Use Case |
|--------|----------|
| **Hyperscaler Press Releases** | AWS, Google, Microsoft, Meta, Oracle announcements |
| **SEC Filings** | Capex data, expansion plans for public companies |
| **Building Permit Databases** | ATTOM, local government records |
| **News APIs** | Data Center Knowledge, DCD, etc. |
| **Kaggle Global Dataset** | Country-level aggregates |

---

## Part 2: Data Collection Strategy

### Phase 1: Seed Database with Open Sources

```
1. Download Epoch AI dataset (CSV)
   - URL: https://epoch.ai/data/data-centers
   - Fields: Location, owner, power capacity, compute, construction timeline

2. Download IM3 Atlas (GeoPackage)
   - URL: https://www.osti.gov/biblio/2550666
   - Fields: Facility name, operator, location, area (sqft)

3. Query OpenStreetMap via Overpass API
   - Tag: telecom=data_center
   - Example query:
   [out:json][timeout:60];
   (
     node["telecom"="data_center"];
     way["telecom"="data_center"];
     relation["telecom"="data_center"];
   );
   out body center;

4. Query Wikidata via SPARQL
   - Get all instances of Q671224 (data center)
   - Include: coordinates, owner, operator, inception date
```

### Phase 2: Enrichment via Research

```
1. Hyperscaler tracking:
   - AWS: 241 known + 83 under construction
   - Google: Track via press releases
   - Microsoft: Track Azure regions + data center news
   - Meta: Prometheus (Ohio), Hyperion (Louisiana), etc.
   - Oracle: Stargate campuses (Abilene, Wisconsin, New Mexico)

2. Monitor news sources:
   - Data Center Knowledge (datacenterknowledge.com)
   - Data Center Dynamics (datacenterdynamics.com)
   - Data Center Frontier (datacenterfrontier.com)

3. Building permits:
   - ATTOM Data (commercial, 300M+ permits)
   - Census Bureau Building Permits Survey
   - Local county records for major markets
```

### Phase 3: Manual Curation & Validation

```
1. Cross-reference multiple sources for each facility
2. Verify coordinates via satellite imagery
3. Track status changes (planned → construction → operational)
4. Add ownership/tenant relationships
```

---

## Part 3: Database Schema

### Core Tables

```sql
-- Main facility table
CREATE TABLE data_centers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE,

    -- Location
    latitude DECIMAL(10, 8) NOT NULL,
    longitude DECIMAL(11, 8) NOT NULL,
    address TEXT,
    city VARCHAR(255),
    state_province VARCHAR(255),
    country VARCHAR(100) NOT NULL,
    country_code CHAR(2),

    -- Status
    status VARCHAR(50) NOT NULL, -- operational, construction, planned, decommissioned
    operational_date DATE,
    construction_start DATE,
    planned_completion DATE,

    -- Specifications
    tier_level VARCHAR(10), -- Tier I, II, III, IV
    total_power_mw DECIMAL(10, 2),
    it_power_mw DECIMAL(10, 2),
    total_area_sqft INTEGER,
    white_space_sqft INTEGER,

    -- Sustainability
    pue DECIMAL(3, 2),
    renewable_percentage INTEGER,
    cooling_type VARCHAR(100),
    water_usage_mgd DECIMAL(10, 4),

    -- Classification
    facility_type VARCHAR(50), -- colocation, hyperscale, enterprise, edge, government
    is_carrier_neutral BOOLEAN,

    -- Metadata
    source VARCHAR(100),
    source_url TEXT,
    verified BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Ownership/Operator relationships
CREATE TABLE organizations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    type VARCHAR(50), -- operator, owner, tenant, developer, investor
    website TEXT,
    logo_url TEXT,
    headquarters_country VARCHAR(100),
    is_hyperscaler BOOLEAN DEFAULT FALSE,
    is_government BOOLEAN DEFAULT FALSE,
    parent_org_id UUID REFERENCES organizations(id)
);

CREATE TABLE data_center_organizations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    data_center_id UUID REFERENCES data_centers(id),
    organization_id UUID REFERENCES organizations(id),
    relationship_type VARCHAR(50), -- owner, operator, developer, tenant, investor
    ownership_percentage DECIMAL(5, 2),
    start_date DATE,
    end_date DATE,
    UNIQUE(data_center_id, organization_id, relationship_type)
);

-- Tenants/Customers
CREATE TABLE tenants (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    data_center_id UUID REFERENCES data_centers(id),
    organization_id UUID REFERENCES organizations(id),
    space_sqft INTEGER,
    power_mw DECIMAL(10, 2),
    contract_start DATE,
    contract_end DATE
);

-- Power & Connectivity
CREATE TABLE power_sources (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    data_center_id UUID REFERENCES data_centers(id),
    source_type VARCHAR(50), -- grid, solar, wind, natural_gas, nuclear
    capacity_mw DECIMAL(10, 2),
    is_onsite BOOLEAN,
    provider VARCHAR(255)
);

CREATE TABLE network_connectivity (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    data_center_id UUID REFERENCES data_centers(id),
    provider VARCHAR(255),
    connection_type VARCHAR(50), -- fiber, subsea, cloud_onramp
    bandwidth_gbps INTEGER
);

-- Data source tracking
CREATE TABLE data_sources (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    data_center_id UUID REFERENCES data_centers(id),
    source_name VARCHAR(100),
    source_url TEXT,
    last_scraped TIMESTAMPTZ,
    confidence_score DECIMAL(3, 2)
);

-- Changelog for tracking updates
CREATE TABLE changelog (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    data_center_id UUID REFERENCES data_centers(id),
    field_changed VARCHAR(100),
    old_value TEXT,
    new_value TEXT,
    changed_at TIMESTAMPTZ DEFAULT NOW(),
    source VARCHAR(100)
);
```

---

## Part 4: Tech Stack

### Frontend (Based on GlobalPulse-1 Architecture)
```
- Vite + React 19
- TypeScript
- D3.js + topojson-client (SVG-based globe - same as GlobalPulse-1)
- Tailwind CSS (glass morphism panels)
- Lucide React icons
- React Markdown for content rendering
```

### Key Visualization Approach (from GlobalPulse-1)
```javascript
// D3 orthographic projection (same as GlobeMap.tsx)
const projection = d3.geoOrthographic()
    .scale(radius)
    .translate([width / 2, height / 2])
    .rotate(rotation);

// Data center markers as SVG circles
svg.selectAll('.data-center-marker')
    .data(dataCenters)
    .enter()
    .append('circle')
    .attr('cx', d => projection([d.longitude, d.latitude])?.[0])
    .attr('cy', d => projection([d.longitude, d.latitude])?.[1])
    .attr('r', d => getMarkerSize(d.power_mw))
    .attr('fill', d => getStatusColor(d.status));
```

### Backend
```
- Supabase (PostgreSQL + Auth + Realtime)
- Edge Functions for data processing
- PostGIS for geospatial queries
```

### Data Pipeline
```
- Python scripts for ETL
- Scheduled cron jobs for updates
- Perplexity/Claude API for news extraction about new data centers
```

### Deployment
```
- Vercel (frontend)
- Supabase (backend)
- GitHub Actions (CI/CD)
```

---

## Part 5: Globe Visualization Features

### Core Display (D3 SVG Approach - like GlobalPulse-1)
```javascript
// Data center markers rendered on SVG globe
const renderDataCenters = (svg, projection, dataCenters) => {
  // Filter to only visible points (on front of globe)
  const visibleDCs = dataCenters.filter(dc => {
    const coords = [dc.longitude, dc.latitude];
    const distance = d3.geoDistance(coords, projection.invert(projection.rotate()));
    return distance < Math.PI / 2; // Front hemisphere only
  });

  // Size scale based on power capacity
  const sizeScale = d3.scaleSqrt()
    .domain([0, 1000]) // 0 to 1000 MW
    .range([3, 20]);   // 3px to 20px radius

  svg.selectAll('.dc-marker')
    .data(visibleDCs, d => d.id)
    .join('circle')
    .attr('class', 'dc-marker')
    .attr('cx', d => projection([d.longitude, d.latitude])?.[0])
    .attr('cy', d => projection([d.longitude, d.latitude])?.[1])
    .attr('r', d => sizeScale(d.power_mw || 10))
    .attr('fill', d => statusColors[d.status])
    .attr('stroke', '#fff')
    .attr('stroke-width', 1.5)
    .attr('opacity', 0.85)
    .style('cursor', 'pointer')
    .on('click', (e, d) => onSelectDataCenter(d));
};
```

### Interactive Features
1. **Click on facility** → Show detail panel with:
   - Name, location, status
   - Owner/operator info
   - Power capacity, tier level
   - Tenants list
   - Construction timeline

2. **Filter controls**:
   - By status (operational/construction/planned)
   - By owner (AWS/Google/Microsoft/Meta/etc.)
   - By type (hyperscale/colocation/enterprise)
   - By power capacity
   - By country/region

3. **Arcs/connections**:
   - Show network connections between facilities
   - Cloud on-ramps to regions

4. **Time slider**:
   - Animate through construction timelines
   - Show historical growth

### Color Scheme
```javascript
const statusColors = {
  operational: '#22c55e',    // Green
  construction: '#f59e0b',   // Amber
  planned: '#3b82f6',        // Blue
  decommissioned: '#6b7280'  // Gray
};

const ownerColors = {
  aws: '#ff9900',
  google: '#4285f4',
  microsoft: '#00a4ef',
  meta: '#0668e1',
  oracle: '#f80000',
  equinix: '#ed1c24',
  digital_realty: '#00629b'
  // ... more
};
```

---

## Part 6: Legal & Ethical Considerations

### Scraping Policy
| Site | Status | Approach |
|------|--------|----------|
| datacentermap.com | Offers exports | Use official data exports (CSV, GeoJSON) |
| baxtel.com | Blocks scrapers | DO NOT scrape - contact for API access |
| cloudscene.com | API planned | Contact for partnership |
| OpenStreetMap | Open | Use Overpass API (free) |
| Wikidata | Open | Use SPARQL endpoint (free) |
| Epoch AI | Open (CC-BY) | Direct download |

### Best Practices
1. Always check robots.txt before scraping
2. Use official APIs/exports when available
3. Rate limit requests (1 req/second max)
4. Cache responses to avoid repeated requests
5. Respect Terms of Service
6. Attribute data sources
7. Do not scrape behind authentication
8. Avoid personal data collection

---

## Part 7: Implementation Phases

### Phase 1: Foundation (Week 1)
- [ ] Set up Next.js project with TypeScript
- [ ] Initialize Supabase project with schema
- [ ] Implement basic globe.gl visualization
- [ ] Import Epoch AI dataset
- [ ] Import IM3 Atlas dataset

### Phase 2: Data Enrichment (Week 2)
- [ ] Build OpenStreetMap Overpass importer
- [ ] Build Wikidata SPARQL importer
- [ ] Create deduplication logic
- [ ] Add organization/ownership data

### Phase 3: UI Features (Week 3)
- [ ] Build detail panel component
- [ ] Implement filter controls
- [ ] Add search functionality
- [ ] Create admin interface for manual curation

### Phase 4: Advanced Features (Week 4)
- [ ] Time slider animation
- [ ] Network connectivity visualization
- [ ] News feed integration
- [ ] Export functionality (CSV, KML)

### Phase 5: Ongoing
- [ ] Set up automated data refresh
- [ ] Monitor news for new announcements
- [ ] Community contribution system
- [ ] API for third-party access

---

## Part 8: Immediate Actions

### Downloads to Obtain
1. **Epoch AI Dataset**: https://epoch.ai/data/data-centers
2. **IM3 Atlas**: https://www.osti.gov/biblio/2550666
3. **DataCenterMap Export**: Contact via https://www.datacentermap.com/research/

### APIs to Register
1. **OpenStreetMap**: No registration needed
2. **Wikidata**: No registration needed
3. **Mapbox** (optional): https://www.mapbox.com/

### Partnerships to Explore
1. **Cloudscene**: API access
2. **Baxtel**: Data licensing
3. **451 Research**: Academic/research access

---

## Appendix: Key Data Sources URLs

### Free/Open Data
- Epoch AI: https://epoch.ai/data/data-centers
- IM3 Atlas: https://www.osti.gov/biblio/2550666
- OpenStreetMap Overpass: https://overpass-turbo.eu/
- Wikidata SPARQL: https://query.wikidata.org/
- Kaggle Dataset: https://www.kaggle.com/datasets/rockyt07/data-center-dataset

### Reference Sites
- DataCenterMap: https://www.datacentermap.com/
- Baxtel Map: https://baxtel.com/map
- Cloudscene: https://cloudscene.com/
- Datacenters.com: https://www.datacenters.com/locations

### News Sources
- Data Center Knowledge: https://www.datacenterknowledge.com/
- Data Center Dynamics: https://www.datacenterdynamics.com/
- Data Center Frontier: https://www.datacenterfrontier.com/

### Globe Visualization
- globe.gl: https://globe.gl/
- react-globe.gl: https://github.com/vasturiano/react-globe.gl
- GitHub Globe Example: https://github.com/janarosmonaliev/github-globe
