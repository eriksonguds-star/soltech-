import {
  ServiceItem,
  SolarPackageTier,
  HowSolarWorksStep,
  SolarBenefitItem,
  SolarChallengeItem,
} from '../types';

export const COMPANY_INFO = {
  name: 'Soltech Industries',
  altName: 'SOLTEC INDUSTRIES',
  slogan: 'the future is as bright as the sun',
  website: 'www.soltechindustries.com.ph',
  hotline: '0917-886-9290',
  officeLocation: 'Tagaytay City, Philippines',
  fbMessenger: 'Soltech Industries Messenger',
  offer: 'Free Consultation and Site Visit',
  aboutText:
    'SOLTEC INDUSTRIES is a forward-thinking renewable energy company which specializes in high-quality solar energy solutions for residential, commercial, and industrial clients. We provide expert services in solar panel installation, system design, maintenance, and energy saving advice — helping our customers reduce energy costs, increase efficiency, and contribute to a more sustainable future. At Solar Technologies, we are committed to delivering reliable, innovative, and cost-effective solar solutions tailored to meet the unique needs of every client.',
  vision:
    'To create a cleaner, more sustainable future by making solar energy accessible to everyone, helping people save on energy costs while protecting the planet.',
  mission:
    'Our mission is to revolutionize the energy landscape by providing sustainable, affordable, and reliable solar solutions that empower individuals, businesses, and communities to reduce their carbon footprint. We are committed to making clean energy accessible to all, driving a greener future through technology, education, and exceptional service.',
};

export const HOW_SOLAR_WORKS_STEPS: HowSolarWorksStep[] = [
  {
    stepNumber: '01',
    title: 'Solar Panels and PV Cells',
    subtitle: 'Photovoltaic Cell Absorption',
    description:
      'PV cells are semiconductor devices that convert sunlight directly into electricity. When sunlight hits the surface of a PV cell, it excites electrons in the silicon material, causing them to flow and create an electric current via the photovoltaic effect.',
    keyFact: 'Arranged in a grid pattern to capture maximum ambient and direct irradiance.',
  },
  {
    stepNumber: '02',
    title: 'Sunlight to DC Power',
    subtitle: 'Direct Current Generation',
    description:
      'Sunlight-to-DC power conversion is the fundamental process behind solar production. The core technology involves photovoltaic cells in solar panels generating direct current (DC) electricity proportionally with sunlight density.',
    keyFact: 'Clean, instantaneous electricity generated with zero mechanical moving parts.',
  },
  {
    stepNumber: '03',
    title: 'Inverter Conversion',
    subtitle: 'DC to AC Transformation',
    description:
      'Inverters convert the raw direct current (DC) electricity produced by solar panels into alternating current (AC) electricity—which is what standard homes, commercial buildings, and industrial facilities use to power appliances and machinery.',
    keyFact: 'High-efficiency smart inverters with real-time digital monitoring and grid synchronization.',
  },
  {
    stepNumber: '04',
    title: 'Storage and Grid Use',
    subtitle: 'Self-Consumption & Net Metering',
    description:
      'Solar energy powers devices in real time during the day. Excess generation can be stored in high-density battery energy storage systems for nighttime/storm use, or dispatched back to the utility grid to earn monthly bill credits through Net Metering.',
    keyFact: 'Allows round-the-clock power reliability and zero waste through bidirectional energy flow.',
  },
];

export const CORE_SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'Design and Engineering',
    tagline: 'Precision 3D Layouts & Performance Simulations',
    description:
      "We design the perfect solar power system tailor-fitted to the needs of our clients. Our engineering team helps clients visualize their solar power system's layout and performance before installation with solar roof plans, mountings, electrical diagrams, and comprehensive system simulations.",
    features: [
      'Tailor-fitted system sizing based on historical power bills',
      'Structural solar roof plans and mounting schematics',
      'Detailed single-line electrical diagrams and CAD layouts',
      'Solar irradiance shading and 3D generation simulation',
    ],
    suggestedPrompt: 'How does Soltech design and simulate a solar roof plan before installation?',
  },
  {
    number: '02',
    title: 'Worry Free Build',
    tagline: 'End-to-End Turnkey Procurement & Commissioning',
    description:
      'We handle everything for our clients from purchasing, procurement, receiving, logistics, and transportation of the materials, through construction and installation, until the testing, commissioning, and energization of the solar power system. Clients can expect a seamless experience from start to finish.',
    features: [
      'Turnkey equipment purchasing and tier-1 materials logistics',
      'Certified electrical engineering and safety compliance',
      'Complete utility distribution net-metering permit processing',
      'Rigorous testing, commissioning, and official energization',
    ],
    suggestedPrompt: 'What steps are included in Soltech’s Worry Free Build service?',
  },
  {
    number: '03',
    title: 'Energy Storage Solution',
    tagline: 'High-Performance Battery Systems & Seamless Backup',
    description:
      'Maximize your solar investment by pairing your system with high-quality energy storage options that ensure you have power when you need it most. Protect against brownouts and maximize nighttime self-consumption.',
    features: [
      'Lithium Iron Phosphate (LFP) high-lifespan batteries',
      'Instantaneous backup switchover during power outages',
      'Hybrid inverter integration with peak-load shaving',
      'Scalable battery capacity for residential to industrial demands',
    ],
    suggestedPrompt: 'How does Soltech Energy Storage protect my home or factory during grid blackouts?',
  },
  {
    number: '04',
    title: 'Maintenance & Upkeep',
    tagline: 'Year-Round Peak Performance Optimization',
    description:
      'We provide comprehensive maintenance services for your system, ensuring your solar panels, inverters, and monitoring systems operate at peak performance year-round. From routine inspections and cleaning to troubleshooting and repairs, we help maximize your energy output and protect your investment.',
    features: [
      'Routine panel cleaning and thermal hotspot drone scans',
      'Inverter diagnostic testing and firmware calibration',
      '24/7 remote monitoring and proactive anomaly detection',
      'Rapid on-site troubleshooting and warranty repair support',
    ],
    suggestedPrompt: 'What maintenance packages does Soltech offer to protect solar panels over 25 years?',
  },
];

export const SOLAR_PACKAGES: SolarPackageTier[] = [
  {
    capacity: '3.3 kW Package',
    kwRating: 3.3,
    type: 'Grid-Tied',
    bestFor: 'Townhouses, small residential homes, monthly electric bills of ₱5,000 – ₱8,000',
    monthlySavingsEstimate: 'Reduces up to 60-80% of daytime electricity charges',
    recommendedRoofArea: 'Approx. 18 – 22 sq meters',
    keyComponents: [
      'Tier-1 Monocrystalline High-Efficiency Solar Panels',
      'Grid-Tie Smart Inverter with WiFi Telemetry',
      'Complete Aluminum Railings & Roof Mountings',
      'AC/DC Protection Breakers & Surge Arresters',
      'Net Metering Ready Documentation',
    ],
  },
  {
    capacity: '5.3 kW Package',
    kwRating: 5.3,
    type: 'Grid-Tied',
    bestFor: 'Medium-sized residential homes, villas, monthly electric bills of ₱9,000 – ₱14,000',
    monthlySavingsEstimate: 'Reduces up to 70-85% of daytime electricity charges',
    recommendedRoofArea: 'Approx. 28 – 35 sq meters',
    keyComponents: [
      'Tier-1 High-Density PV Modules',
      'Smart Grid-Tied Inverter with Mobile App Access',
      'Corrosion-Resistant Anodized Mounting Hardware',
      'Integrated Lightning & Surge Protection System',
      'Worry-Free Turnkey Installation & Testing',
    ],
  },
  {
    capacity: '6.4 kW Package',
    kwRating: 6.4,
    type: 'Hybrid',
    bestFor: 'Modern residences, clinics, offices requiring 24/7 power resilience and blackout protection',
    monthlySavingsEstimate: 'Eliminates daytime power bills and provides night battery power',
    recommendedRoofArea: 'Approx. 34 – 42 sq meters',
    keyComponents: [
      'High-Output Photovoltaic Modules',
      'Hybrid Inverter with Smart Battery Management',
      'Deep-Cycle Lithium (LFP) Battery Energy Storage',
      'Zero-Second Automatic Transfer Switch (ATS)',
      'Real-Time Cloud Energy Analytics Dashboard',
    ],
  },
  {
    capacity: '8.2 kW Package',
    kwRating: 8.2,
    type: 'Hybrid',
    bestFor: 'Large residential homes, commercial offices, restaurants, cold-storage retail',
    monthlySavingsEstimate: 'Significant energy cost offset plus full facility backup during outages',
    recommendedRoofArea: 'Approx. 44 – 54 sq meters',
    keyComponents: [
      'High-Density Dual-Glass Solar Panels',
      'Commercial-Grade Hybrid Smart Inverter',
      'High-Capacity Modular LFP Battery Storage',
      'Comprehensive AC/DC Distribution Box',
      'Free Site Visit & Tagaytay/Nationwide Delivery',
    ],
  },
  {
    capacity: '10.62 kW Package',
    kwRating: 10.62,
    type: 'Hybrid',
    bestFor: 'Estates, resort hotels, multi-tenant commercial buildings, light manufacturing',
    monthlySavingsEstimate: 'Massive reduction in commercial utility tariffs and peak-rate surcharges',
    recommendedRoofArea: 'Approx. 58 – 70 sq meters',
    keyComponents: [
      'Industrial-Grade Bifacial/Monocrystalline Panels',
      'Heavy-Duty Three-Phase Hybrid Inverter System',
      'Expanded LFP Battery Rack for Prolonged Night Backup',
      'Full Net Metering & Distribution Utility Compliance',
      'Comprehensive Lifetime Engineering Support',
    ],
  },
  {
    capacity: '12.9 kW+ & MW Scale',
    kwRating: 12.9,
    type: 'Grid-Tied',
    bestFor: 'Industrial warehouses, agro-industrial facilities, manufacturing plants, large commercial hubs',
    monthlySavingsEstimate: 'Heavy commercial power cost mitigation and ESG carbon offset credits',
    recommendedRoofArea: 'Approx. 70 – 150+ sq meters',
    keyComponents: [
      'Utility-Scale High-Wattage Photovoltaic Array',
      'Multi-MPPT High-Efficiency Three-Phase Inverters',
      'Optional Scalable Battery Energy Storage (BESS)',
      'Substation Interconnect & Power Quality Harmonizers',
      'Custom Turnkey Engineering, Procurement & Commissioning',
    ],
  },
];

export const SOLAR_BENEFITS: SolarBenefitItem[] = [
  {
    category: 'Cost Savings',
    title: 'Drastically Reduce Utility Bills',
    points: [
      'Reduces monthly electricity bills significantly from day one.',
      'Earn credits for surplus power generated via Net Metering.',
      'Government and utility incentives to accelerate financial return.',
      'Extremely low operating and maintenance costs over a 25-30 year lifespan.',
    ],
  },
  {
    category: 'Environmental Impact',
    title: '100% Clean, Renewable & Abundant',
    points: [
      'Solar energy is limitless and renewable as long as the sun shines.',
      'Generates little to no emissions, actively combating global climate change.',
      'Zero air pollution, water pollution, or destructive fossil fuel extraction.',
      'Significantly lowers your personal and corporate carbon footprint.',
    ],
  },
  {
    category: 'Energy Independence',
    title: 'Shield from Grid Volatility & Blackouts',
    points: [
      'Produces clean on-site power, reducing dependence on the external grid.',
      'Particularly beneficial in areas with unreliable or expensive electricity supply.',
      'Reduces national and local reliance on imported volatile fossil fuels.',
      'Provides peace of mind with continuous power for homes and businesses.',
    ],
  },
  {
    category: 'Property Value',
    title: 'Increase Long-Term Real Estate Value',
    points: [
      'Properties with installed solar systems sell faster and at higher valuations.',
      'Viewed by prospective buyers as a premium, cost-saving asset.',
      'Enhances building energy ratings and sustainable architectural appeal.',
      'Future-proofs your property for evolving clean energy standards.',
    ],
  },
];

export const SOLAR_CHALLENGES: SolarChallengeItem[] = [
  {
    title: 'Initial Investment',
    problem: 'Upfront equipment and installation capital required for panels, inverters, and storage.',
    soltechSolution: 'Soltech offers tailored system sizing, transparent turnkey packages, and rapid payback schedules.',
  },
  {
    title: 'Intermittency & Night-time',
    problem: 'Solar power is generated during daylight hours and varies with weather or seasonal clouds.',
    soltechSolution: 'Seamless Hybrid LFP battery storage and Grid-Tied Net Metering provide 24/7 continuous energy.',
  },
  {
    title: 'Grid Integration & Permits',
    problem: 'Connecting to utility grids and securing net-metering approvals can be administratively complex.',
    soltechSolution: 'Our Worry Free Build service handles 100% of DU permitting, engineering documentation, and testing.',
  },
  {
    title: 'Space & Roof Optimization',
    problem: 'Limited roof surface area in urban or densely populated developments.',
    soltechSolution: 'We utilize high-efficiency PV cells and 3D simulation to maximize kW capacity per square meter.',
  },
];

export const GLOBAL_TRENDS = {
  recordGrowth: 'In 2024, global solar generation increased by 30% year-over-year, reaching over 2,000 terawatt-hours (TWh), marking its highest growth rate since 2017.',
  ieaProjection: 'The International Energy Agency (IEA) projects that solar will meet nearly half of the world’s rising electricity demand through 2027.',
  futureProjection: 'Solar PV is projected to account for 64% of all non-hydropower renewable installed capacity by 2032 as the world transitions toward sustainability.',
};

export const WHY_CHOOSE_US = [
  {
    title: 'Competitive Market Value',
    description: 'We deliver top-tier engineering with the most competitive pricing and highest return on investment in the market.',
  },
  {
    title: 'Certified Technical Expertise',
    description: 'Our team of certified solar professionals brings years of specialized experience ensuring safe, reliable installations.',
  },
  {
    title: 'Premium Quality Products',
    description: 'We use only the highest quality solar panels, smart inverters, and lithium energy storage systems from trusted global tier-1 brands.',
  },
  {
    title: 'Tailor-Fitted Customization',
    description: 'Each property is unique. We provide custom-designed solar solutions optimized for your exact roof layout and power consumption.',
  },
  {
    title: 'Sustainability & Free Support',
    description: 'Save money while contributing to a healthier planet. We offer Free Consultations, Free Site Visits in Tagaytay and nationwide, and lifetime maintenance.',
  },
];

export const VOICE_PROMPTS = [
  '🎙️ "What is the difference between Grid-Tied and Hybrid solar packages?"',
  '🎙️ "How does Net Metering work with Soltech Industries?"',
  '🎙️ "Can I schedule a free site visit in Tagaytay or nearby areas?"',
  '🎙️ "How does Soltech’s Worry Free Build service work from start to finish?"',
  '🎙️ "What solar package size do I need for a ₱10,000 monthly electric bill?"',
  '🎙️ "Explain how PV cells and smart inverters convert sunlight to AC power."'
];
