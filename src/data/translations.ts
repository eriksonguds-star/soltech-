export type Language = 'en' | 'tl';

export interface FAQItem {
  id: string;
  category: string;
  question: string;
  answer: string;
  highlights?: string[];
  suggestedPrompt: string;
}

export interface TranslationDictionary {
  navbar: {
    servingBadge: string;
    slogan: string;
    freeVisitNotice: string;
    freeVisitOffer: string;
    callNow: string;
    about: string;
    howItWorks: string;
    services: string;
    packages: string;
    benefits: string;
    faq: string;
    calculator: string;
    solVoiceButton: string;
    freeSiteVisitButton: string;
    languageToggle: string;
    switchPrompt: string;
  };
  hero: {
    sloganBadge: string;
    mainHeadlineStart: string;
    mainHeadlineHighlight: string;
    headlineStart: string;
    headlineHighlight: string;
    subtitle: string;
    subheadline: string;
    metricSystemTypes: string;
    metricSystemTypesVal: string;
    metricSystemTypesSub: string;
    metricLifespan: string;
    metricLifespanVal: string;
    metricLifespanSub: string;
    metricTurnkey: string;
    metricTurnkeyVal: string;
    metricTurnkeySub: string;
    metricOffer: string;
    metricOfferVal: string;
    metricOfferSub: string;
    metricTypesLabel: string;
    metricTypesVal: string;
    metricTypesSub: string;
    metricLifeLabel: string;
    metricLifeVal: string;
    metricLifeSub: string;
    metricTurnkeyLabel: string;
    metricOfferLabel: string;
  };
  ctaBanner: {
    heading: string;
    subheading: string;
    scheduleBtn: string;
  };
  voiceDock: {
    buttonLabel: string;
    listening: string;
    speaking: string;
    expandTitle: string;
  };
  voiceConsole: {
    title: string;
    geminiBadge: string;
    statusListening: string;
    statusSpeaking: string;
    statusProcessing: string;
    statusReady: string;
    tapToStop: string;
    speakNow: string;
    thinking: string;
    listening: string;
    audioMuted: string;
    audioUnmuted: string;
    promptHelper: string;
    typePlaceholder: string;
    defaultGreeting: string;
  };
  aboutSection: {
    badge: string;
    heading: string;
    subheading: string;
    companyIntro: string;
    visionTitle: string;
    visionText: string;
    missionTitle: string;
    missionText: string;
    fastFactsTitle: string;
    askAiVisionPrompt: string;
    askAiButton: string;
    scheduleVisitButton: string;
  };
  howItWorksSection: {
    badge: string;
    heading: string;
    subheading: string;
    steps: {
      stepNumber: string;
      title: string;
      subtitle: string;
      description: string;
      keyFact: string;
    }[];
    systemsTitle: string;
    systemsSubtitle: string;
    gridTiedTitle: string;
    gridTiedDesc: string;
    hybridTitle: string;
    hybridDesc: string;
    offGridTitle: string;
    offGridDesc: string;
  };
  servicesSection: {
    badge: string;
    heading: string;
    subheading: string;
    serviceLabel: string;
    deliverablesLabel: string;
    askAiPrompt: string;
    bookVisit: string;
    items: {
      number: string;
      title: string;
      tagline: string;
      description: string;
      features: string[];
      suggestedPrompt: string;
    }[];
  };
  packagesSection: {
    badge: string;
    heading: string;
    subheading: string;
    tabAll: string;
    tabGridTied: string;
    tabHybrid: string;
    targetApp: string;
    expectedBenefit: string;
    hardwareIncluded: string;
    freeSurveyBadge: string;
    warrantyBadge: string;
    askAiBtn: string;
    getQuoteBtn: string;
    calloutBadge: string;
    calloutHeading: string;
    calloutText: string;
    callNowBtn: string;
    bookVisitBtn: string;
    packages: {
      capacity: string;
      type: 'Grid-Tied' | 'Hybrid';
      bestFor: string;
      monthlySavingsEstimate: string;
      recommendedRoofArea: string;
      keyComponents: string[];
    }[];
  };
  benefitsSection: {
    badge: string;
    heading: string;
    subheading: string;
    challengesBadge: string;
    challengesHeading: string;
    challengesSubheading: string;
    challengeLabel: string;
    soltechSolutionLabel: string;
    globalTrendsTitle: string;
    futureSolarTitle: string;
    provenExcellence: string;
    whyChooseHeading: string;
    askAiWhySoltech: string;
    getStartedTitle: string;
    getStartedDesc: string;
    scheduleFreeVisit: string;
    trendsHeading: string;
    futureHeading: string;
    whyChooseBadge: string;
    askWhyBtn: string;
    consultationCardTitle: string;
    consultationCardText: string;
    scheduleBtn: string;
  };
  faqSection: {
    badge: string;
    heading: string;
    subheading: string;
    allCategory: string;
    catAll: string;
    catInstallation: string;
    catMaintenance: string;
    catIncentives: string;
    catGeneral: string;
    keyTakeaways: string;
    askAiFaqBtn: string;
    requestFreeSiteSurvey: string;
    haveQuestionTitle: string;
    haveQuestionDesc: string;
    speakWithAiBtn: string;
    askAiExplain: string;
    requestSurvey: string;
    footerFaqHeading: string;
    footerFaqText: string;
    speakWithAi: string;
    faqs: FAQItem[];
  };
  calculatorSection: {
    badge: string;
    heading: string;
    subheading: string;
    billSliderLabel: string;
    monthlyBill: string;
    estSystemSize: string;
    estAnnualGen: string;
    estAnnualSavings: string;
    paybackEst: string;
    netMeteringCredit: string;
    askAiAuditBtn: string;
    bookVisitBtn: string;
  };
  proposalModal: {
    title: string;
    subtitle: string;
    freeSurveyCallout: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    locationLabel: string;
    locationPlaceholder: string;
    propertyLabel: string;
    systemLabel: string;
    billLabel: string;
    notesLabel: string;
    cancelBtn: string;
    submitBtn: string;
    submitting: string;
    successTitle: string;
    successText: string;
    closeBtn: string;
  };
  footer: {
    description: string;
    tagaytayHQ: string;
    gridHybrid: string;
    freeSiteVisit: string;
    ourServices: string;
    solarPackages: string;
    contactTitle: string;
    contactInquiries: string;
    freeConsultationText: string;
    allRightsReserved: string;
  };
}

export const translations: Record<Language, TranslationDictionary> = {
  en: {
    navbar: {
      servingBadge: 'Tagaytay City • Serving Nationwide',
      slogan: 'the future is as bright as the sun',
      freeVisitNotice: 'Free Site Visit & Assessment in Tagaytay & Nationwide',
      freeVisitOffer: 'Free Consultation & Site Visit',
      callNow: '0917-886-9290',
      about: 'About Us',
      howItWorks: 'How Solar Works',
      services: 'Services',
      packages: 'System Packages',
      benefits: 'Benefits',
      faq: 'FAQ',
      calculator: 'ROI Calculator',
      solVoiceButton: 'SolVoice AI',
      freeSiteVisitButton: 'Free Site Visit',
      languageToggle: 'Language',
      switchPrompt: 'Switch to Tagalog / Filipino',
    },
    hero: {
      sloganBadge: 'the future is as bright as the sun',
      mainHeadlineStart: 'High-Quality Solar Energy Solutions for',
      mainHeadlineHighlight: 'Homes, Businesses & Industry',
      headlineStart: 'High-Quality Solar Energy Solutions for ',
      headlineHighlight: 'Homes, Businesses & Industry',
      subtitle:
        'Specializing in solar panel installation, system design, energy storage, and comprehensive maintenance. Save on energy costs while protecting the planet with Soltech Industries.',
      subheadline:
        'Specializing in solar panel installation, system design, energy storage, and comprehensive maintenance. Save on energy costs while protecting the planet with Soltech Industries.',
      metricSystemTypes: 'SYSTEM TYPES',
      metricSystemTypesVal: 'Grid-Tied & Hybrid',
      metricSystemTypesSub: '3.3kW to Megawatt Scale',
      metricLifespan: 'SYSTEM LIFESPAN',
      metricLifespanVal: '25 – 30 Years',
      metricLifespanSub: 'Low maintenance upkeep',
      metricTurnkey: 'TURNKEY SERVICE',
      metricTurnkeyVal: 'Worry Free Build',
      metricTurnkeySub: 'Permits to Energization',
      metricOffer: 'SPECIAL OFFER',
      metricOfferVal: 'Free Site Visit',
      metricOfferSub: 'Tagaytay & Nationwide',
      metricTypesLabel: 'SYSTEM TYPES',
      metricTypesVal: 'Grid-Tied & Hybrid',
      metricTypesSub: '3.3kW to Megawatt Scale',
      metricLifeLabel: 'SYSTEM LIFESPAN',
      metricLifeVal: '25 – 30 Years',
      metricLifeSub: 'Low maintenance upkeep',
      metricTurnkeyLabel: 'TURNKEY SERVICE',
      metricOfferLabel: 'SPECIAL OFFER',
    },
    ctaBanner: {
      heading: 'Ready to Take Control of Your Energy Future?',
      subheading:
        'Contact SOLTECH INDUSTRIES today. Discover how easy it is to switch to clean solar energy for your home or business.',
      scheduleBtn: 'Schedule Free Site Visit',
    },
    voiceDock: {
      buttonLabel: 'Speak with AI Agent',
      listening: 'Listening...',
      speaking: 'AI Speaking...',
      expandTitle: 'Open full voice conversation console',
    },
    voiceConsole: {
      title: 'SolVoice AI Solar Advisor',
      geminiBadge: 'Gemini 3.7 Flash',
      statusListening: 'Listening to your voice... (Speak now)',
      statusSpeaking: 'SolVoice is speaking...',
      statusProcessing: 'Analyzing renewable engineering query...',
      statusReady: 'Ready • Click the mic to speak or choose a prompt',
      tapToStop: 'Tap to Stop',
      speakNow: 'Speak Now',
      thinking: 'Thinking',
      listening: 'Listening',
      audioMuted: 'Audio muted',
      audioUnmuted: 'Audio unmuted',
      promptHelper: 'Click any prompt to ask SolVoice immediately:',
      typePlaceholder: "Type your solar inquiry (e.g., 'What package size is best for a ₱12,000 monthly bill?')...",
      defaultGreeting: 'Click the microphone button to ask Soltech AI about Grid-Tied vs Hybrid systems, Net Metering savings, or free site visits.',
    },
    aboutSection: {
      badge: 'Company Profile & Vision',
      heading: 'Leading the Clean Energy Transition in the Philippines',
      subheading:
        'SOLTEC INDUSTRIES is a forward-thinking renewable energy provider committed to making solar energy accessible, reliable, and cost-effective.',
      companyIntro:
        'SOLTEC INDUSTRIES specializes in high-quality solar energy solutions for residential, commercial, and industrial clients. We provide expert services in solar panel installation, system design, maintenance, and energy saving advice — helping our customers reduce energy costs, increase efficiency, and contribute to a more sustainable future. Headquartered in Tagaytay City, we serve clients across Luzon, Visayas, and Mindanao.',
      visionTitle: 'Our Vision',
      visionText:
        'To create a cleaner, more sustainable future by making solar energy accessible to everyone, helping people save on energy costs while protecting the planet.',
      missionTitle: 'Our Mission',
      missionText:
        'To revolutionize the energy landscape by providing sustainable, affordable, and reliable solar solutions that empower individuals, businesses, and communities to reduce their carbon footprint. We are committed to making clean energy accessible to all, driving a greener future through technology, education, and exceptional service.',
      fastFactsTitle: 'Why Soltech Stands Apart',
      askAiVisionPrompt: 'Tell me more about Soltech Industries’ vision, mission, and why clean solar energy matters in the Philippines.',
      askAiButton: 'Ask SolVoice about our Mission',
      scheduleVisitButton: 'Book Free Site Visit',
    },
    howItWorksSection: {
      badge: 'Clean Technology Explained',
      heading: 'How Solar Energy Works',
      subheading:
        'Harness the natural power of the sun to generate clean, dependable electricity for your home or enterprise through 4 simple stages.',
      steps: [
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
      ],
      systemsTitle: 'Solar System Configurations',
      systemsSubtitle: 'Choosing the Right Setup for Your Energy Demands',
      gridTiedTitle: 'Grid-Tied System',
      gridTiedDesc:
        'Directly interconnected with the local utility power grid (e.g. Meralco, Batelec). Generates electricity during daylight hours and exports surplus power for Net Metering bill credits. Most affordable ROI.',
      hybridTitle: 'Hybrid System (Storage + Grid)',
      hybridDesc:
        'Combines grid connection with lithium battery storage. Powers your facility during the day, charges batteries for nighttime, and provides instant emergency backup power during brownouts.',
      offGridTitle: 'Off-Grid System',
      offGridDesc:
        'Completely independent from the electrical grid with dedicated battery banks and generator integration. Ideal for remote islands, farms, resorts, and areas without utility lines.',
    },
    servicesSection: {
      badge: 'Full Turnkey Engineering Services',
      heading: 'Comprehensive Services from Concept to Energization',
      subheading:
        'SOLTEC INDUSTRIES provides seamless, end-to-end solar solutions ensuring guaranteed power performance, compliance, and lifetime asset reliability.',
      serviceLabel: 'Service',
      deliverablesLabel: 'Deliverables & Capabilities:',
      askAiPrompt: 'Ask SolVoice about this',
      bookVisit: 'Book Site Visit',
      items: [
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
      ],
    },
    packagesSection: {
      badge: 'Engineered Package Capacities',
      heading: 'SOLTEC Solar Energy Packages',
      subheading:
        'Explore our Grid-Tied and Hybrid package configurations from 3.3 kW residential setups to 12.9 kW+ and megawatt industrial installations.',
      tabAll: 'All System Packages',
      tabGridTied: 'Grid-Tied Systems (Net Metering)',
      tabHybrid: 'Hybrid Systems (Battery Storage)',
      targetApp: 'Target Application:',
      expectedBenefit: 'Expected Benefit:',
      hardwareIncluded: 'Included Engineering & Hardware:',
      freeSurveyBadge: 'Free Site Survey Included',
      warrantyBadge: '25-Yr Warranty',
      askAiBtn: 'Ask AI',
      getQuoteBtn: 'Get Quote',
      calloutBadge: 'Direct Engineering Consultation & Free Site Visit',
      calloutHeading: 'Need a Custom Sizing or Latest Package Quote?',
      calloutText:
        'We would gladly accept your inquiries with a Free Consultation and Site Visit in Tagaytay City and nationwide. Contact our hotline or message our engineering team on FB Messenger.',
      callNowBtn: 'Call 0917-886-9290',
      bookVisitBtn: 'Book Free Site Visit',
      packages: [
        {
          capacity: '3.3 kW Package',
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
      ],
    },
    benefitsSection: {
      badge: 'Economic & Environmental Advantages',
      heading: 'The Benefits of Solar Energy',
      subheading:
        'Solar energy not only helps reduce environmental impacts, but also offers substantial economic and societal benefits towards a sustainable and energy-efficient future.',
      challengesBadge: 'Problem-Solving Engineering',
      challengesHeading: 'Navigating Challenges in Solar Adoption',
      challengesSubheading:
        'How SOLTEC INDUSTRIES solves common barriers in solar transition through technology, storage, and turnkey compliance.',
      challengeLabel: 'Industry Challenge:',
      soltechSolutionLabel: 'Soltech Engineering Solution:',
      globalTrendsTitle: 'Record Surge in Solar Generation',
      futureSolarTitle: 'Solar Set to Dominate by 2032',
      provenExcellence: 'Proven Excellence & Warranty',
      whyChooseHeading: 'Why Choose Soltech Industries',
      askAiWhySoltech: 'Ask SolVoice AI Why Soltech',
      getStartedTitle: "Let's Get Started!",
      getStartedDesc: "If you're ready to take control of your energy future, SOLTECH INDUSTRIES is here to help. Contact us today for a free consultation.",
      scheduleFreeVisit: 'Schedule Free Site Visit',
      trendsHeading: 'Global Solar Energy Trends',
      futureHeading: 'The Future of Solar Energy',
      whyChooseBadge: 'Proven Excellence',
      askWhyBtn: 'Ask SolVoice AI Why Soltech',
      consultationCardTitle: "Let's Get Started!",
      consultationCardText: "If you're ready to take control of your energy future, SOLTECH INDUSTRIES is here to help. Contact us today for a free consultation.",
      scheduleBtn: 'Schedule Free Site Visit',
    },
    faqSection: {
      badge: 'Customer Confidence & Guidance',
      heading: 'Frequently Asked Questions',
      subheading:
        'Everything you need to know about solar installation, maintenance, Net Metering laws, and government incentives with SOLTEC INDUSTRIES.',
      allCategory: 'All Questions',
      catAll: 'All Questions',
      catInstallation: 'Installation',
      catMaintenance: 'Maintenance',
      catIncentives: 'Incentives',
      catGeneral: 'General',
      keyTakeaways: 'Key Takeaways:',
      askAiFaqBtn: 'Ask SolVoice AI to Explain',
      requestFreeSiteSurvey: 'Request Free Site Survey →',
      haveQuestionTitle: 'Have a specific question about your property?',
      haveQuestionDesc: 'Speak directly to our AI solar voice agent or book a free engineering site visit in Tagaytay City and nationwide.',
      speakWithAiBtn: 'Speak with AI',
      askAiExplain: 'Ask SolVoice to explain this',
      requestSurvey: 'Request Free Site Survey →',
      footerFaqHeading: 'Have a specific question about your property?',
      footerFaqText: 'Speak directly to our AI solar voice agent or book a free engineering site visit in Tagaytay City and nationwide.',
      speakWithAi: 'Speak with AI',
      faqs: [
        {
          id: 'faq-1',
          category: 'Installation',
          question: 'How long does a solar installation take with Soltech Industries?',
          answer:
            'For residential installations (3.3 kW to 10 kW), the physical roof mounting and electrical hookup typically take only 1 to 3 days. For commercial and industrial facilities (12.9 kW to Megawatt scale), construction ranges from 2 to 6 weeks. Our Worry Free Build service manages every step including structural inspection, procurement, DU permitting, and final energization.',
          highlights: [
            '1–3 days for residential turnkey installation',
            'Full Worry Free Build handling all permits & energization',
            'Zero disruption to your daily home or business routines',
          ],
          suggestedPrompt: 'How long does Soltech take to install a residential solar package?',
        },
        {
          id: 'faq-2',
          category: 'Installation',
          question: 'What type of roof is suitable for solar panels in the Philippines?',
          answer:
            'Soltech designs mounting solutions for all common Philippine roof types: GI corrugated sheets, rib-type metal roofs, standing seam roofs, clay/concrete tiles, and reinforced concrete flat decks. Our engineers conduct a thorough structural load inspection and 3D irradiance survey during your Free Site Visit to ensure hurricane-rated wind load resistance (up to 250 km/h).',
          highlights: [
            'Compatible with GI sheets, standing seam, clay tiles, and concrete decks',
            'Certified for Philippine typhoon wind speeds up to 250 km/h',
            'Custom 3D CAD modeling during your Free Site Visit',
          ],
          suggestedPrompt: 'Can Soltech install solar panels on metal and tile roofs in the Philippines?',
        },
        {
          id: 'faq-3',
          category: 'Maintenance',
          question: 'How much maintenance do solar panels require?',
          answer:
            'Solar PV systems have zero mechanical moving parts and require minimal maintenance. In the Philippines, regular rainfall clears away most superficial dust. We recommend a gentle rinse and visual inspection twice a year to remove dust, bird droppings, or pollen. Soltech provides comprehensive 25-year maintenance contracts including thermal drone scans and 24/7 cloud monitoring.',
          highlights: [
            'Zero moving parts ensures 25 to 30 years of quiet operation',
            'Bi-annual visual inspection and fresh water rinse',
            'Soltech 24/7 digital inverter monitoring detects any faults in real time',
          ],
          suggestedPrompt: 'What maintenance does a Soltech solar power system need?',
        },
        {
          id: 'faq-4',
          category: 'Maintenance',
          question: 'What happens during brownouts or rainy days?',
          answer:
            'On rainy or cloudy days, solar panels still produce 20% to 40% of their peak output using diffuse daylight. During grid power outages (brownouts), a standard Grid-Tied system automatically shuts down for utility lineman safety. However, if you choose a Soltech Hybrid System with TerraCell battery storage, it automatically switches in milliseconds to power your lights, refrigerators, and critical equipment.',
          highlights: [
            'Diffuse daylight continues generating 20–40% on overcast days',
            'Hybrid systems provide zero-second automatic backup during blackouts',
            'Tier-1 Lithium Iron Phosphate (LFP) batteries store daytime surplus for night',
          ],
          suggestedPrompt: 'How do Soltech hybrid solar batteries handle brownouts in the Philippines?',
        },
        {
          id: 'faq-5',
          category: 'Incentives',
          question: 'What is Net Metering in the Philippines, and how does it reduce my bill?',
          answer:
            'Under the Philippine Renewable Energy Act (RA 9513), customers with solar installations up to 100 kW can export excess daytime power back to their Distribution Utility (DU like Meralco, Batelec, Visayan Electric). The exported power is credited against your nighttime electric consumption at the blended generation rate, substantially lowering your monthly power bills.',
          highlights: [
            'Official Philippine Law: Renewable Energy Act (RA 9513)',
            'Earn peso credits on your bill for every kilowatt-hour exported',
            'Soltech handles 100% of DU Net Metering paperwork & meter replacement',
          ],
          suggestedPrompt: 'Explain how Net Metering works in the Philippines with Meralco and Soltech.',
        },
        {
          id: 'faq-6',
          category: 'Incentives',
          question: 'Are there tax incentives or commercial financing options available?',
          answer:
            'Yes! Commercial and industrial solar projects benefit from the Board of Investments (BOI) Green Energy incentives, including Income Tax Holidays (ITH) and duty-free importation of capital equipment. Residential and commercial clients can also access green solar loans through major Philippine banks (BDO, BPI, Security Bank) with low interest rates and flexible 3- to 7-year terms.',
          highlights: [
            'BOI fiscal incentives for commercial solar investments',
            'Partner bank solar loan programs with affordable monthly amortization',
            'Fast payback periods typically between 3.5 to 5.5 years',
          ],
          suggestedPrompt: 'What government incentives and bank loans exist for solar in the Philippines?',
        },
        {
          id: 'faq-7',
          category: 'General',
          question: 'How do I book a Free Consultation and Site Visit with Soltech?',
          answer:
            'Booking is easy and 100% free! You can click the "Free Site Visit" button anywhere on our website, fill in our quick inquiry form, or call our Tagaytay City hotline at 0917-886-9290. Our certified engineers will visit your premises, measure your roof dimensions, evaluate sunlight exposure, and provide a tailored sizing report.',
          highlights: [
            '100% free with no purchase obligation',
            'Available for homeowners and businesses in Tagaytay and nationwide',
            'Call 0917-886-9290 or message us on FB Messenger today',
          ],
          suggestedPrompt: 'How do I schedule a free site survey with Soltech Industries?',
        },
      ],
    },
    calculatorSection: {
      badge: 'Instant Financial Feasibility',
      heading: 'Solar Savings & Sizing Calculator',
      subheading:
        'Estimate your recommended solar capacity, monthly electric bill savings in Philippine Peso, and Net Metering return on investment.',
      billSliderLabel: 'Average Monthly Electric Bill (₱ PHP):',
      monthlyBill: 'Monthly Bill',
      estSystemSize: 'Recommended System Size',
      estAnnualGen: 'Estimated Annual Generation',
      estAnnualSavings: 'Est. Annual Electricity Savings',
      paybackEst: 'Est. Payback Period',
      netMeteringCredit: 'Est. 25-Year Net Savings',
      askAiAuditBtn: 'Ask AI Solar Advisor to Audit My Bill',
      bookVisitBtn: 'Book Free Engineering Site Survey',
    },
    proposalModal: {
      title: 'Book Free Consultation & Site Visit',
      subtitle: 'Soltech Industries • Tagaytay City & Nationwide Solar Engineering',
      freeSurveyCallout:
        '100% Free Site Survey: Our certified solar engineers will inspect your roof structure, evaluate shading, and prepare a 3D simulation with guaranteed savings.',
      nameLabel: 'Full Name / Contact Person *',
      namePlaceholder: 'e.g. Juan dela Cruz',
      phoneLabel: 'Contact Phone / Mobile *',
      phonePlaceholder: '0917-xxx-xxxx',
      emailLabel: 'Email Address',
      emailPlaceholder: 'name@email.com',
      locationLabel: 'Property Location (City / Province) *',
      locationPlaceholder: 'e.g. Tagaytay City, Cavite',
      propertyLabel: 'Property Classification',
      systemLabel: 'System Type Desired',
      billLabel: 'Average Monthly Bill',
      notesLabel: 'Additional Notes / Roof Details',
      cancelBtn: 'Cancel',
      submitBtn: 'Schedule Free Site Visit',
      submitting: 'Submitting Request...',
      successTitle: 'Consultation Request Received!',
      successText:
        'Thank you. A Soltech certified renewable energy engineer from our Tagaytay City office will contact you shortly to confirm your free site visit and 3D solar assessment.',
      closeBtn: 'Return to Site',
    },
    footer: {
      description:
        'Forward-thinking renewable energy provider specializing in high-quality solar energy solutions for residential, commercial, and industrial clients.',
      tagaytayHQ: 'Tagaytay City HQ',
      gridHybrid: 'Grid-Tied & Hybrid',
      freeSiteVisit: 'Free Site Visit',
      ourServices: 'Our Services',
      solarPackages: 'Solar Packages',
      contactTitle: 'Contact & Inquiries',
      contactInquiries: 'Contact & Inquiries',
      freeConsultationText: '✓ Free Consultation and Site Visit',
      allRightsReserved: 'All rights reserved.',
    },
  },
  tl: {
    navbar: {
      servingBadge: 'Tagaytay City • Naglilingkod sa Buong Pilipinas',
      slogan: 'ang kinabukasan ay kasing liwanag ng araw',
      freeVisitNotice: 'Libreng Site Visit at Pagsusuri sa Tagaytay at Buong Bansa',
      freeVisitOffer: 'Libreng Konsultasyon at Site Visit',
      callNow: '0917-886-9290',
      about: 'Tungkol sa Amin',
      howItWorks: 'Paano Gumagana',
      services: 'Mga Serbisyo',
      packages: 'Mga Solar Package',
      benefits: 'Mga Benepisyo',
      faq: 'Mga Tanong (FAQ)',
      calculator: 'Calculator ng Tipid',
      solVoiceButton: 'SolVoice AI',
      freeSiteVisitButton: 'Libreng Site Visit',
      languageToggle: 'Wika',
      switchPrompt: 'Lumipat sa Ingles / English',
    },
    hero: {
      sloganBadge: 'ang kinabukasan ay kasing liwanag ng araw',
      mainHeadlineStart: 'Mataas na Kalidad na Solusyon sa Solar para sa',
      mainHeadlineHighlight: 'Tahanan, Negosyo at Industriya',
      headlineStart: 'Mataas na Kalidad na Solusyon sa Solar para sa ',
      headlineHighlight: 'Tahanan, Negosyo at Industriya',
      subtitle:
        'Dalubhasa sa pagkakabit ng solar panel, disenyo ng sistema, pag-iimbak ng enerhiya (battery storage), at kumpletong maintenance. Magtipid sa kuryente habang pinoprotektahan ang kalikasan kasama ang Soltech Industries.',
      subheadline:
        'Dalubhasa sa pagkakabit ng solar panel, disenyo ng sistema, pag-iimbak ng enerhiya (battery storage), at kumpletong maintenance. Magtipid sa kuryente habang pinoprotektahan ang kalikasan kasama ang Soltech Industries.',
      metricSystemTypes: 'URI NG SISTEMA',
      metricSystemTypesVal: 'Grid-Tied at Hybrid',
      metricSystemTypesSub: '3.3kW hanggang Megawatt Scale',
      metricLifespan: 'TAGAL NG SISTEMA',
      metricLifespanVal: '25 – 30 Taon',
      metricLifespanSub: 'Mababang gastos sa maintenance',
      metricTurnkey: 'SERBISYONG TURNKEY',
      metricTurnkeyVal: 'Worry Free Build',
      metricTurnkeySub: 'Permiso hanggang Pagpapagana',
      metricOffer: 'ESPESYAL NA ALOK',
      metricOfferVal: 'Libreng Site Visit',
      metricOfferSub: 'Tagaytay at Buong Bansa',
      metricTypesLabel: 'URI NG SISTEMA',
      metricTypesVal: 'Grid-Tied at Hybrid',
      metricTypesSub: '3.3kW hanggang Megawatt Scale',
      metricLifeLabel: 'TAGAL NG SISTEMA',
      metricLifeVal: '25 – 30 Taon',
      metricLifeSub: 'Mababang gastos sa maintenance',
      metricTurnkeyLabel: 'SERBISYONG TURNKEY',
      metricOfferLabel: 'ESPESYAL NA ALOK',
    },
    ctaBanner: {
      heading: 'Handa ka na bang Hawakan ang Kinabukasan ng Iyong Kuryente?',
      subheading:
        'Makipag-ugnayan sa SOLTECH INDUSTRIES ngayon. Tuklasin kung gaano kadaling lumipat sa malinis na solar energy para sa iyong bahay o negosyo.',
      scheduleBtn: 'Mag-iskedyul ng Libreng Site Visit',
    },
    voiceDock: {
      buttonLabel: 'Kausapin ang AI Agent',
      listening: 'Nakikinig...',
      speaking: 'Nagsasalita ang AI...',
      expandTitle: 'Buksan ang buong console ng boses',
    },
    voiceConsole: {
      title: 'SolVoice AI Tagapayo sa Solar',
      geminiBadge: 'Gemini 3.7 Flash',
      statusListening: 'Nakikinig sa iyong boses... (Magsalita na)',
      statusSpeaking: 'Nagsasalita si SolVoice...',
      statusProcessing: 'Sinusuri ang katanungan sa solar engineering...',
      statusReady: 'Handa na • Pindutin ang mic o pumili ng tanong sa ibaba',
      tapToStop: 'Pindutin para Ihinto',
      speakNow: 'Magsalita Na',
      thinking: 'Nag-iisip',
      listening: 'Nakikinig',
      audioMuted: 'Naka-mute ang tunog',
      audioUnmuted: 'Bukas ang tunog',
      promptHelper: 'Pindutin ang alinmang tanong para kausapin agad si SolVoice:',
      typePlaceholder: "I-type ang iyong tanong (hal. 'Anong package ang bagay sa ₱10,000 na kuryente?')...",
      defaultGreeting: 'Pindutin ang mikropono para magtanong sa Soltech AI tungkol sa Grid-Tied, Hybrid, Net Metering, o mag-book ng libreng site visit.',
    },
    aboutSection: {
      badge: 'Profile ng Kumpanya at Bisyon',
      heading: 'Nangunguna sa Paglipat sa Malinis na Enerhiya sa Pilipinas',
      subheading:
        'Ang SOLTEC INDUSTRIES ay isang kumpanya ng renewable energy na nakatuon sa paggawa ng solar energy na madaling maabot, maaasahan, at abot-kaya.',
      companyIntro:
        'Ang SOLTEC INDUSTRIES ay dalubhasa sa mataas na kalidad na solusyon sa solar energy para sa mga residential, commercial, at industrial na kliyente. Nagbibigay kami ng serbisyo sa pagkakabit ng solar panel, disenyo ng sistema, maintenance, at payo sa pagtitipid ng enerhiya — tumutulong sa aming mga customer na bawasan ang bayarin sa kuryente at mag-ambag sa mas luntiang kinabukasan. Ang aming punong tanggapan ay nasa Lungsod ng Tagaytay, at naglilingkod kami sa buong Pilipinas.',
      visionTitle: 'Ang Aming Bisyon',
      visionText:
        'Lumikha ng mas malinis at mas napapanatiling kinabukasan sa pamamagitan ng paggawa ng solar energy na abot-kamay ng lahat, tumutulong sa mga tao na makatipid sa kuryente habang pinangangalagaan ang ating planeta.',
      missionTitle: 'Ang Aming Misyon',
      missionText:
        'Baguhin ang larangan ng enerhiya sa pamamagitan ng pagbibigay ng napapanatili, abot-kaya, at maaasahang solusyon sa solar na nagbibigay-kapangyarihan sa mga indibidwal, negosyo, at komunidad upang mabawasan ang carbon footprint. Nakatuon kami na gawing accessible ang malinis na enerhiya para sa lahat sa pamamagitan ng teknolohiya, edukasyon, at de-kalidad na serbisyo.',
      fastFactsTitle: 'Bakit Natatangi ang Soltech',
      askAiVisionPrompt: 'Ipaliwanag ang bisyon, misyon, at kahalagahan ng Soltech Industries sa solar energy sa Pilipinas sa wikang Tagalog.',
      askAiButton: 'Tanungin si SolVoice sa Misyon',
      scheduleVisitButton: 'Mag-book ng Libreng Site Visit',
    },
    howItWorksSection: {
      badge: 'Paliwanag sa Teknolohiya',
      heading: 'Paano Gumagana ang Solar Energy',
      subheading:
        'Gamitin ang likas na liwanag ng araw upang makalikha ng malinis at maaasahang kuryente para sa iyong tahanan o negosyo sa 4 na simpleng hakbang.',
      steps: [
        {
          stepNumber: '01',
          title: 'Solar Panels at PV Cells',
          subtitle: 'Pagsipsip ng Liwanag ng Araw',
          description:
            'Ang PV cells ay mga semiconductor device na direktang nagpapalit ng sikat ng araw patungong kuryente. Kapag tumama ang sikat ng araw sa ibabaw ng silicon PV cell, pinapakilos nito ang mga electron para lumikha ng kuryente gamit ang photovoltaic effect.',
          keyFact: 'Nakaayos sa grid pattern upang sumipsip ng pinakamataas na sikat ng araw.',
        },
        {
          stepNumber: '02',
          title: 'Sikat ng Araw patungong DC Power',
          subtitle: 'Paglikha ng Direct Current',
          description:
            'Ang paglikha ng DC power ay ang pangunahing proseso sa likod ng solar energy. Ang mga photovoltaic cell sa solar panel ay patuloy na lumilikha ng direct current (DC) kuryente habang may sikat ng araw.',
          keyFact: 'Malinis at agarang kuryente na walang gumagalaw na mekanikal na bahagi.',
        },
        {
          stepNumber: '03',
          title: 'Inverter Conversion',
          subtitle: 'Pagpapalit mula DC patungong AC',
          description:
            'Pinapalitan ng smart solar inverter ang direct current (DC) na galing sa panels patungong alternating current (AC) na kuryente — ito ang karaniwang ginagamit ng mga appliances sa bahay, opisina, at mga makinarya sa pabrika.',
          keyFact: 'Mataas na efficiency smart inverters na may real-time monitoring sa mobile app.',
        },
        {
          stepNumber: '04',
          title: 'Storage at Paggamit sa Grid',
          subtitle: 'Konsumo at Net Metering',
          description:
            'Direktang pinapaandar ng solar ang mga kagamitan sa araw. Ang sobrang kuryente ay maaaring itago sa mga battery storage system para magamit sa gabi o brownout, o ibenta pabalik sa utility grid (Meralco, atbp.) upang maging bawas sa bill gamit ang Net Metering.',
          keyFact: 'May maaasahang kuryente araw at gabi nang walang nasasayang na enerhiya.',
        },
      ],
      systemsTitle: 'Mga Uri ng Solar System',
      systemsSubtitle: 'Piliin ang Tamang Setup para sa Iyong Pangangailangan',
      gridTiedTitle: 'Grid-Tied System (Naka-konekta sa Grid)',
      gridTiedDesc:
        'Direktang konektado sa utility grid (tulad ng Meralco, Batelec). Gumagawa ng kuryente sa araw at nag-e-export ng sobrang kuryente para sa Net Metering credits. Pinakamabilis ang balik ng puhunan.',
      hybridTitle: 'Hybrid System (May Battery + Grid)',
      hybridDesc:
        'Kombinasyon ng grid connection at lithium battery storage. Nagbibigay ng kuryente sa araw, nag-iimbak para sa gabi, at may agarang kuryente tuwing may brownout.',
      offGridTitle: 'Off-Grid System (Nagsasarili)',
      offGridDesc:
        'Ganap na hiwalay sa grid gamit ang malalaking battery bank. Perpekto para sa mga isla, bukid, resort, o liblib na lugar na walang linya ng kuryente.',
    },
    servicesSection: {
      badge: 'Buong Turnkey Engineering Services',
      heading: 'Komprehensibong Serbisyo Mula Disenyo Hanggang Pagpapagana',
      subheading:
        'Nagbibigay ang SOLTEC INDUSTRIES ng kumpletong solusyon sa solar upang masiguro ang garantisadong tipid sa kuryente, pagsunod sa batas, at pangmatagalang kalidad.',
      serviceLabel: 'Serbisyo',
      deliverablesLabel: 'Mga Kasamang Deliverables at Kakayahan:',
      askAiPrompt: 'Tanungin si SolVoice tungkol dito',
      bookVisit: 'Magpa-site Visit',
      items: [
        {
          number: '01',
          title: 'Disenyo at Inhinyeriya (Design & Engineering)',
          tagline: 'Tumpak na 3D Layout at Simulation ng Kuryente',
          description:
            'Dinedisenyo namin ang perpektong solar power system na angkop sa bubong at konsumo ng kliyente. Tumutulong ang aming mga inhinyero gamit ang 3D roof plans, mounting schematics, single-line electrical diagrams, at pagsusuri ng sikat ng araw bago simulan ang pagkakabit.',
          features: [
            'Sukat ng sistema batay sa nakaraang electric bill',
            'Istruktural na plano sa bubong at mounting schematics',
            'Detalyadong single-line electrical diagrams at CAD layout',
            'Pagsusuri sa lilim at 3D simulation ng kuryente',
          ],
          suggestedPrompt: 'Paano idinidisenyo ng Soltech ang solar roof plan bago ikabit?',
        },
        {
          number: '02',
          title: 'Worry Free Build',
          tagline: 'Kumpletong Pagbili ng Materyales Hanggang Pagpapagana',
          description:
            'Kami na ang bahala sa lahat: pagbili ng Tier-1 materyales, transportasyon at delivery, konstruksyon at pagkakabit, hanggang sa pagsusuri (testing), commissioning, at opisyal na pagpapagana (energization). Walang alalahanin ang kliyente mula simula hanggang matapos.',
          features: [
            'Turnkey procurement ng Tier-1 certified equipment',
            'Sertipikadong electrical engineering at kaligtasan',
            'Pagproseso ng lahat ng DU Net Metering permit at papeles',
            'Masusing testing, commissioning, at opisyal na pagpapagana',
          ],
          suggestedPrompt: 'Anu-ano ang mga kasama sa Worry Free Build service ng Soltech?',
        },
        {
          number: '03',
          title: 'Solusyon sa Energy Storage (Battery)',
          tagline: 'De-kalidad na Baterya para sa Tuluy-tuloy na Kuryente',
          description:
            'Sulitin ang iyong solar investment sa pamamagitan ng pagkabit ng lithium battery storage upang may kuryente ka pa rin sa oras ng brownout at magamit ang naimbak na solar sa gabi.',
          features: [
            'Mataas ang buhay na Lithium Iron Phosphate (LFP) batteries',
            'Agarang paglipat ng kuryente (zero delay) kapag may brownout',
            'Hybrid inverter integration na may smart battery management',
            'Maaaring dagdagan ang kapasidad para sa bahay o pabrika',
          ],
          suggestedPrompt: 'Paano pinoprotektahan ng Soltech Energy Storage ang bahay ko kapag may blackout?',
        },
        {
          number: '04',
          title: 'Pagpapanatili at Maintenance',
          tagline: 'Alaga para sa 25-30 Taong Tuluy-tuloy na Kuryente',
          description:
            'Nagbibigay kami ng komprehensibong maintenance para sa inyong mga solar panel, inverter, at monitoring systems upang manatiling nasa pinakamataas na antas ng produksyon. Mula sa regular na paglilinis hanggang sa thermal scan at pagkukumpuni.',
          features: [
            'Regular na paglilinis ng panels at drone thermal hotspot scan',
            'Inverter diagnostic testing at firmware calibration',
            '24/7 cloud monitoring upang agad matukoy ang anumang aberya',
            'Mabilis na on-site repair at suporta sa warranty',
          ],
          suggestedPrompt: 'Anong maintenance packages ang alok ng Soltech para sa solar panels?',
        },
      ],
    },
    packagesSection: {
      badge: 'Mga Sukat at Kapasidad ng Package',
      heading: 'Mga SOLTEC Solar Energy Package',
      subheading:
        'Tingnan ang aming mga Grid-Tied at Hybrid package mula 3.3 kW para sa mga tahanan hanggang 12.9 kW+ at Megawatt scale para sa mga industriya.',
      tabAll: 'Lahat ng Package',
      tabGridTied: 'Grid-Tied Systems (Net Metering)',
      tabHybrid: 'Hybrid Systems (May Battery Storage)',
      targetApp: 'Angkop Para Sa:',
      expectedBenefit: 'Inaasahang Benepisyo:',
      hardwareIncluded: 'Kasama sa Inhinyeriya at Hardware:',
      freeSurveyBadge: 'Kasama ang Libreng Site Survey',
      warrantyBadge: '25-Taong Warranty',
      askAiBtn: 'Itanong sa AI',
      getQuoteBtn: 'Humingi ng Quote',
      calloutBadge: 'Direktang Konsultasyon at Libreng Site Visit',
      calloutHeading: 'Nais mo ba ng Custom Sizing o Pinakabagong Package Quote?',
      calloutText:
        'Ikalulugod naming tanggapin ang iyong katanungan kasama ang Libreng Konsultasyon at Site Visit sa Tagaytay City at sa buong bansa. Tawagan ang aming hotline o mag-message sa FB Messenger.',
      callNowBtn: 'Tawag sa 0917-886-9290',
      bookVisitBtn: 'Mag-book ng Libreng Site Visit',
      packages: [
        {
          capacity: '3.3 kW Package',
          type: 'Grid-Tied',
          bestFor: 'Townhouse, maliit na residential na bahay, buwanang kuryente na ₱5,000 – ₱8,000',
          monthlySavingsEstimate: 'Bumawas ng hanggang 60-80% sa bayarin sa kuryente sa araw',
          recommendedRoofArea: 'Tinatayang 18 – 22 metro kwadrado',
          keyComponents: [
            'Tier-1 Monocrystalline High-Efficiency Solar Panels',
            'Grid-Tie Smart Inverter na may WiFi Telemetry',
            'Kumpletong Aluminum Railings at Roof Mountings',
            'AC/DC Protection Breakers at Surge Arresters',
            'Dokumentasyon na Handa para sa Net Metering',
          ],
        },
        {
          capacity: '5.3 kW Package',
          type: 'Grid-Tied',
          bestFor: 'Katamtamang laking bahay, villa, buwanang kuryente na ₱9,000 – ₱14,000',
          monthlySavingsEstimate: 'Bumawas ng hanggang 70-85% sa bayarin sa kuryente sa araw',
          recommendedRoofArea: 'Tinatayang 28 – 35 metro kwadrado',
          keyComponents: [
            'Tier-1 High-Density PV Modules',
            'Smart Grid-Tied Inverter na may Mobile App Access',
            'Matibay at Anodized Mounting Hardware laban sa kalawang',
            'Proteksyon laban sa kidlat at electrical surge',
            'Worry-Free Turnkey Installation at Testing',
          ],
        },
        {
          capacity: '6.4 kW Package',
          type: 'Hybrid',
          bestFor: 'Modernong tahanan, klinika, opisina na nangangailangan ng tuluy-tuloy na kuryente at proteksyon sa brownout',
          monthlySavingsEstimate: 'Mawawala ang bill sa araw at may kuryente pa sa gabi gamit ang baterya',
          recommendedRoofArea: 'Tinatayang 34 – 42 metro kwadrado',
          keyComponents: [
            'High-Output Photovoltaic Modules',
            'Hybrid Inverter na may Smart Battery Management',
            'Deep-Cycle Lithium (LFP) Battery Energy Storage',
            'Mabilisang Automatic Transfer Switch (ATS)',
            'Real-Time Cloud Energy Analytics Dashboard',
          ],
        },
        {
          capacity: '8.2 kW Package',
          type: 'Hybrid',
          bestFor: 'Malaking tahanan, commercial office, restaurant, cold-storage retail',
          monthlySavingsEstimate: 'Malaking bawas sa kuryente plus buong backup tuwing may power outage',
          recommendedRoofArea: 'Tinatayang 44 – 54 metro kwadrado',
          keyComponents: [
            'High-Density Dual-Glass Solar Panels',
            'Commercial-Grade Hybrid Smart Inverter',
            'High-Capacity Modular LFP Battery Storage',
            'Komprehensibong AC/DC Distribution Box',
            'Libreng Site Visit at Delivery sa Tagaytay / Buong Bansa',
          ],
        },
        {
          capacity: '10.62 kW Package',
          type: 'Hybrid',
          bestFor: 'Malalaking resort, hotel, multi-tenant commercial buildings, light manufacturing',
          monthlySavingsEstimate: 'Napakalaking bawas sa commercial utility tariffs at peak surcharges',
          recommendedRoofArea: 'Tinatayang 58 – 70 metro kwadrado',
          keyComponents: [
            'Industrial-Grade Bifacial/Monocrystalline Panels',
            'Heavy-Duty Three-Phase Hybrid Inverter System',
            'Pinalaking LFP Battery Rack para sa matagalang backup sa gabi',
            'Kumpletong Net Metering at Utility Compliance',
            'Panghabambuhay na Suporta sa Inhinyeriya',
          ],
        },
        {
          capacity: '12.9 kW+ & MW Scale',
          type: 'Grid-Tied',
          bestFor: 'Industrial warehouses, pabrika, malalaking commercial mall at agro-industrial facilities',
          monthlySavingsEstimate: 'Malaking tipid sa pang-industriyang kuryente at ESG carbon offset credits',
          recommendedRoofArea: 'Tinatayang 70 – 150+ metro kwadrado',
          keyComponents: [
            'Utility-Scale High-Wattage Photovoltaic Array',
            'Multi-MPPT High-Efficiency Three-Phase Inverters',
            'Opsiyonal na Scalable Battery Energy Storage (BESS)',
            'Substation Interconnect at Power Quality Harmonizers',
            'Custom Turnkey Engineering, Procurement at Commissioning',
          ],
        },
      ],
    },
    benefitsSection: {
      badge: 'Mga Benepisyo sa Ekonomiya at Kalikasan',
      heading: 'Ang mga Benepisyo ng Solar Energy',
      subheading:
        'Hindi lamang nakatutulong ang solar energy sa kalikasan, nagdudulot din ito ng malaking tipid sa pera at mas matatag na supply ng kuryente.',
      challengesBadge: 'Solusyon sa mga Hamon',
      challengesHeading: 'Pagtugon sa mga Hamon sa Paglipat sa Solar',
      challengesSubheading:
        'Paano nilulutas ng SOLTEC INDUSTRIES ang mga karaniwang hadlang sa solar gamit ang makabagong teknolohiya at serbisyo.',
      challengeLabel: 'Hamon sa Industriya:',
      soltechSolutionLabel: 'Solusyon ng Soltech Engineering:',
      globalTrendsTitle: 'Mabilis na Paglago ng Paggamit ng Solar sa Buong Mundo',
      futureSolarTitle: 'Solar ang Magiging Pangunahing Enerhiya Pagdating ng 2032',
      provenExcellence: 'Subok na Kahusayan at 25-Taong Warranty',
      whyChooseHeading: 'Bakit Piliin ang Soltech Industries',
      askAiWhySoltech: 'Tanungin si SolVoice Bakit Soltech',
      getStartedTitle: 'Simulan Natin!',
      getStartedDesc: 'Kung handa ka nang hawakan ang iyong enerhiya at makatipid, narito ang SOLTECH INDUSTRIES upang tumulong. Makipag-ugnayan para sa libreng konsultasyon.',
      scheduleFreeVisit: 'Mag-iskedyul ng Libreng Site Visit',
      trendsHeading: 'Pandaigdigang Trend sa Solar Energy',
      futureHeading: 'Ang Kinabukasan ng Solar Energy',
      whyChooseBadge: 'Subok na Kahusayan',
      askWhyBtn: 'Tanungin si SolVoice Bakit Soltech',
      consultationCardTitle: 'Simulan Natin!',
      consultationCardText: 'Kung handa ka nang hawakan ang iyong enerhiya at makatipid, narito ang SOLTECH INDUSTRIES upang tumulong. Makipag-ugnayan para sa libreng konsultasyon.',
      scheduleBtn: 'Mag-iskedyul ng Libreng Site Visit',
    },
    faqSection: {
      badge: 'Gabay at Tiwala ng Customer',
      heading: 'Mga Madalas Itanong (FAQ)',
      subheading:
        'Lahat ng kailangan mong malaman tungkol sa solar installation, maintenance, Net Metering, at mga insentibo mula sa gobyerno kasama ang SOLTEC INDUSTRIES.',
      allCategory: 'Lahat ng Tanong',
      catAll: 'Lahat ng Tanong',
      catInstallation: 'Pagkakabit (Installation)',
      catMaintenance: 'Maintenance',
      catIncentives: 'Mga Insentibo',
      catGeneral: 'Pangkalahatan',
      keyTakeaways: 'Mahahalagang Punto:',
      askAiFaqBtn: 'Ipaliwanag kay SolVoice AI',
      requestFreeSiteSurvey: 'Humiling ng Libreng Site Survey →',
      haveQuestionTitle: 'May partikular ka bang tanong para sa iyong property?',
      haveQuestionDesc: 'Magsalita nang direkta sa aming AI solar voice agent o mag-book ng libreng site visit sa Tagaytay City at buong bansa.',
      speakWithAiBtn: 'Kausapin ang AI',
      askAiExplain: 'Ipaliwanag kay SolVoice',
      requestSurvey: 'Humiling ng Libreng Site Survey →',
      footerFaqHeading: 'May partikular ka bang tanong para sa iyong property?',
      footerFaqText: 'Magsalita nang direkta sa aming AI solar voice agent o mag-book ng libreng site visit sa Tagaytay City at buong bansa.',
      speakWithAi: 'Kausapin ang AI',
      faqs: [
        {
          id: 'faq-1',
          category: 'Installation',
          question: 'Gaano katagal ang pagkakabit ng solar panel sa Soltech Industries?',
          answer:
            'Para sa mga residential installation (3.3 kW hanggang 10 kW), ang pisikal na paglalagay sa bubong at koneksyon sa kuryente ay karaniwang tumatagal lamang ng 1 hanggang 3 araw. Para sa mga commercial at industrial (12.9 kW pataas), aabutin ng 2 hanggang 6 na linggo. Ang aming Worry Free Build service ang nag-aasikaso sa lahat kabilang ang structural inspection, procurement, DU permitting, at opisyal na pagpapagana.',
          highlights: [
            '1–3 araw para sa residential turnkey installation',
            'Buong Worry Free Build ang nag-aasikaso sa permit at energization',
            'Walang abala sa inyong pang-araw-araw na gawain o operasyon ng negosyo',
          ],
          suggestedPrompt: 'Gaano katagal bago maikabit ang residential solar package ng Soltech?',
        },
        {
          id: 'faq-2',
          category: 'Installation',
          question: 'Anong mga uri ng bubong ang puwedeng lagyan ng solar panel sa Pilipinas?',
          answer:
            'Dinedisenyo ng Soltech ang mounting para sa lahat ng karaniwang bubong sa Pilipinas: GI corrugated sheets, rib-type metal roof, standing seam, clay o concrete tiles, at reinforced concrete flat roof deck. Nagsasagawa ang aming mga inhinyero ng structural load inspection at 3D simulation sa inyong Libreng Site Visit upang masiguro ang tibay laban sa bagyo (hanggang 250 km/h wind load).',
          highlights: [
            'Tugma sa yero, rib-type, tiles, at semento/concrete roof deck',
            'Sertipikado para sa hangin ng bagyo sa Pilipinas hanggang 250 km/h',
            'Libreng 3D solar assessment bago simulan ang pagkakabit',
          ],
          suggestedPrompt: 'Puwede ba magpakabit ng solar sa bubong na yero o semento?',
        },
        {
          id: 'faq-3',
          category: 'Maintenance',
          question: 'Gaano kadalas kailangang linisin at imintina ang mga solar panel?',
          answer:
            'Walang gumagalaw na mekanikal na piyesa ang solar PV system kaya napakababa ng maintenance. Sa Pilipinas, ang regular na ulan ay nakatutulong sa pag-alis ng alikabok. Inirerekomenda namin ang banayad na paghugas ng tubig at visual inspection dalawang beses sa isang taon. Nagbibigay din ang Soltech ng 25-taong warranty at 24/7 cloud monitoring sa inverter para agad maayos ang anumang aberya.',
          highlights: [
            'Walang gumagalaw na bahagi kaya tahimik at matagal ang buhay (25-30 taon)',
            'Paglilinis ng 2 beses sa isang taon gamit ang malinis na tubig',
            'May 24/7 cloud telemetry monitoring para sa mabilis na maintenance',
          ],
          suggestedPrompt: 'Paano alagaan at linisin ang solar panel ng Soltech?',
        },
        {
          id: 'faq-4',
          category: 'Maintenance',
          question: 'Ano ang mangyayari tuwing maulan o kapag may brownout?',
          answer:
            'Tuwing maulan o maulap, patuloy pa ring lumilikha ang solar panels ng 20% hanggang 40% na kuryente mula sa diffuse daylight. Kapag may brownout sa grid, ang Grid-Tied system ay awtomatikong hihinto para sa kaligtasan ng mga lineman ng kuryente. Subalit kung gagamit ka ng Soltech Hybrid System na may lithium battery storage, kusa at agad nitong papaganahin ang inyong ilaw, ref, at mahahalagang gamit nang walang delay.',
          highlights: [
            'Gumagawa pa rin ng kuryente kahit maulap o umuulan',
            'May agarang kuryente tuwing blackout kapag Hybrid na may baterya',
            'Tier-1 Lithium (LFP) battery para sa pangmatagalan at ligtas na backup',
          ],
          suggestedPrompt: 'Paano gumagana ang hybrid battery ng Soltech tuwing brownout sa Pilipinas?',
        },
        {
          id: 'faq-5',
          category: 'Incentives',
          question: 'Ano ang Net Metering sa Pilipinas at paano ito nakakabawas sa bill?',
          answer:
            'Sa ilalim ng Philippine Renewable Energy Act (RA 9513), ang mga customer na may solar hanggang 100 kW ay maaaring magbenta ng sobrang kuryente sa araw pabalik sa distribution utility (tulad ng Meralco, Batelec, Visayan Electric). Ang naipong credits ay awtomatikong ibinabawas sa inyong konsumo sa gabi, na nagdudulot ng napakalaking bawas sa buwanang bill.',
          highlights: [
            'Batas sa Pilipinas: Renewable Energy Act of 2008 (RA 9513)',
            'Bawas sa bill ang bawat kilowatt-hour na sobrang kuryente na ibenta sa grid',
            '100% ng pagproseso ng Net Metering papers ay asikaso ng Soltech',
          ],
          suggestedPrompt: 'Paano gumagana ang Meralco Net Metering kasama ang Soltech?',
        },
        {
          id: 'faq-6',
          category: 'Incentives',
          question: 'Mayroon bang tax incentives o solar loan financing sa mga bangko?',
          answer:
            'Opo! Ang mga commercial at industrial solar projects ay may BOI Green Energy incentives tulad ng Income Tax Holidays (ITH) at duty-free capital equipment importation. Mayroon ding mga green solar loan ang mga nangungunang bangko sa Pilipinas (BDO, BPI, Security Bank) na may mababang interes at 3 hanggang 7 taong pagbabayad upang maabot ang ROI sa loob ng 3.5 hanggang 5 taon.',
          highlights: [
            'BOI fiscal incentives para sa mga negosyo at pabrika',
            'Solar bank loan financing na may magaan na buwanang hulog',
            'Mabilis na balik ng puhunan (3.5 hanggang 5.5 taon lamang)',
          ],
          suggestedPrompt: 'Anu-anong bangko sa Pilipinas ang may pautang para sa solar installation?',
        },
        {
          id: 'faq-7',
          category: 'General',
          question: 'Paano mag-book ng Libreng Konsultasyon at Site Visit sa Soltech?',
          answer:
            'Napakadali at 100% libre! I-click lamang ang "Libreng Site Visit" button sa website, punan ang maikling form, o tawagan ang aming hotline sa Tagaytay City sa 0917-886-9290. Bibisitahin ng aming mga lisensyadong inhinyero ang inyong property para sukatin ang bubong, suriin ang sikat ng araw, at magbigay ng eksaktong estimate.',
          highlights: [
            '100% libre at walang obligasyong bumili',
            'Para sa bahay o negosyo sa Tagaytay at buong Pilipinas',
            'Tawagan ang 0917-886-9290 o mag-message sa FB Messenger',
          ],
          suggestedPrompt: 'Paano mag-book ng libreng site visit sa Soltech Industries?',
        },
      ],
    },
    calculatorSection: {
      badge: 'Mabilisang Pagsusuri sa Tipid',
      heading: 'Calculator ng Tipid sa Solar',
      subheading:
        'Tantiyahin ang angkop na laki ng solar panel, tinatayang buwanang matitipid sa kuryente sa Philippine Peso, at kailan mababawi ang puhunan.',
      billSliderLabel: 'Karaniwang Buwanang Kuryente (₱ PHP):',
      monthlyBill: 'Buwanang Bill',
      estSystemSize: 'Inirerekomendang Sukat ng Solar',
      estAnnualGen: 'Tinatayang Kuryente Bawat Taon',
      estAnnualSavings: 'Tinatayang Matitipid Bawat Taon',
      paybackEst: 'Tinatayang Bawi ng Puhunan',
      netMeteringCredit: 'Kabuuang Tipid sa 25 Taon',
      askAiAuditBtn: 'Tanungin ang AI Advisor na Suriin ang Aking Bill',
      bookVisitBtn: 'Mag-book ng Libreng Site Visit',
    },
    proposalModal: {
      title: 'Mag-book ng Libreng Konsultasyon at Site Visit',
      subtitle: 'Soltech Industries • Tagaytay City at Buong Pilipinas',
      freeSurveyCallout:
        '100% Libreng Site Survey: Susuriin ng aming mga lisensyadong inhinyero ang iyong bubong, titingnan ang lilim, at gagawa ng 3D simulation na may garantisadong tipid.',
      nameLabel: 'Buong Pangalan / Contact Person *',
      namePlaceholder: 'hal. Juan dela Cruz',
      phoneLabel: 'Telepono / Mobile Number *',
      phonePlaceholder: '0917-xxx-xxxx',
      emailLabel: 'Email Address',
      emailPlaceholder: 'pangalan@email.com',
      locationLabel: 'Lokasyon ng Property (Lungsod / Lalawigan) *',
      locationPlaceholder: 'hal. Tagaytay City, Cavite',
      propertyLabel: 'Uri ng Property',
      systemLabel: 'Nais na Uri ng Solar System',
      billLabel: 'Karaniwang Buwanang Kuryente',
      notesLabel: 'Karagdagang Impormasyon sa Bubong',
      cancelBtn: 'Kanselahin',
      submitBtn: 'I-schedule ang Libreng Site Visit',
      submitting: 'Ipinapadala ang Kahilingan...',
      successTitle: 'Natanggap ang Inyong Kahilingan!',
      successText:
        'Maraming salamat. Makikipag-ugnayan sa inyo ang sertipikadong solar engineer ng Soltech mula sa aming tanggapan sa Tagaytay City upang kumpirmahin ang libreng site visit at 3D solar assessment.',
      closeBtn: 'Bumalik sa Site',
    },
    footer: {
      description:
        'Kumpanya ng renewable energy na dalubhasa sa mataas na kalidad na solusyon sa solar para sa residential, commercial, at industrial na mga kliyente.',
      tagaytayHQ: 'Tagaytay City HQ',
      gridHybrid: 'Grid-Tied at Hybrid',
      freeSiteVisit: 'Libreng Site Visit',
      ourServices: 'Aming Mga Serbisyo',
      solarPackages: 'Mga Solar Package',
      contactTitle: 'Kontak at Inquiries',
      contactInquiries: 'Kontak at Inquiries',
      freeConsultationText: '✓ Libreng Konsultasyon at Site Visit',
      allRightsReserved: 'Lahat ng karapatan ay nakalaan.',
    },
  },
};
