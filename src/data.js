export const enquiryCampaignFields = ['utm_source', 'utm_medium', 'utm_campaign']
export const enquiryProjectFields = [
  ['location', 'Project location', 120],
  ['projectType', 'Project type', 120],
  ['timeline', 'Target date or timeline', 120],
]

export function formatProjectBrief(fields) {
  return [
    ['Name', fields.name],
    ['Company', fields.company],
    ['Email', fields.email],
    ...enquiryProjectFields.map(([key, label]) => [label, fields[key]]),
  ].filter(([, value]) => value?.trim())
    .map(([label, value]) => `${label}: ${value.trim()}`)
    .concat('', fields.message.trim()).join('\n')
}

export const company = {
  email: 'slonixbim.team@gmail.com', phone: '+91 8431752365', telephone: '+918431752365',
  address: 'BHIVE Workspace HSR 27th Main',
  mapsUrl: 'https://maps.app.goo.gl/28VR1idDHwAdj7S66',
  heroVideo: '/videos/construction_bg.mp4',
  heroPoster: '/images/construction-poster.jpg',
}
export const services = [
  { slug:'solar-pv-design', title:'Solar PV Design', sector:'Renewable energy', image:'/images/generated/solar.webp', headline:'Smarter solar design. Better project execution.', description:'Solar photovoltaic design and technical documentation for developers, installers, engineering consultants, and contractors.', topics:['Solar PV system design','Solar panel layout design','Single line diagrams (SLD)','Electrical design documentation','Solar permit drawing packages','Roof plans & site layouts'], approach:'We work with client-provided specifications, site information, design criteria, and applicable jurisdictional requirements to develop organized, review-ready solar deliverables.' },
  { slug:'bim-vdc', title:'BIM & VDC', sector:'Digital construction', image:'/images/generated/bim.webp', headline:'Better information. Better coordination.', description:'Digital modeling, coordination, and construction documentation that help architecture, engineering, and construction teams work from a shared understanding.', topics:['Architectural BIM modeling','Structural BIM modeling','MEP BIM modeling','3D BIM coordination','Clash detection support','Model-based drawings & schedules'], approach:'Our modeling workflows align with your BIM standards, agreed levels of development, project requirements, and documentation expectations.' },
  { slug:'cad-drafting', title:'CAD Drafting', sector:'Technical documentation', image:'/images/generated/cad.webp', headline:'Precision in every line. Clarity in every detail.', description:'Translate concepts, markups, sketches, and existing documentation into organized 2D drawings and 3D CAD models.', topics:['2D CAD drafting','3D CAD modeling','Technical drawing preparation','Shop drawings','As-built drawings','Drawing conversion & updates'], approach:'We focus on drawing clarity, layer organization, dimensional consistency, and adherence to your drafting standards.' },
  { slug:'mep-design', title:'MEP Design', sector:'Building systems', image:'/images/generated/mep.webp', headline:'Integrated systems. Coordinated buildings.', description:'Mechanical, electrical, and plumbing drafting, modeling, and documentation support for consultants, contractors, and building design teams.', topics:['HVAC layouts & duct routing','Electrical layouts & power distribution','Water supply & drainage plans','Fire protection layouts','MEP coordination','MEP shop drawings'], approach:'We consider client design criteria, building information, coordination requirements, and applicable project standards while preparing MEP documentation.' },
  { slug:'fire-safety-plans', title:'Fire Safety Plans', sector:'Safety documentation', image:'/images/generated/fire.webp', headline:'Clear documentation. Safer spaces.', description:'Fire safety drawing and documentation support for commercial, residential, and other building projects.', topics:['Fire escape plans','Emergency evacuation plans','Fire protection layouts','Fire alarm layouts','Life safety plans','Fire safety documentation'], approach:'We prepare drawings using client specifications and applicable project criteria.', note:'Final compliance review, approvals, and professional certifications remain subject to the relevant qualified professionals and authorities.' },
  { slug:'architectural-design', title:'Architectural Design', sector:'Architecture & construction', image:'/images/generated/architecture.webp', headline:'Design intent, brought into detail.', description:'Architectural drafting, modeling, and construction documentation for residential, commercial, and other building developments.', topics:['Architectural floor plans','Elevations & sections','3D architectural modeling','Construction drawings','Architectural detailing','Drawing documentation'], approach:'We work with your design intent, drawing standards, project specifications, and reference information to prepare clear, coordinated architectural deliverables.' },
  { slug:'structural-engineering', title:'Structural Engineering', sector:'Structural documentation', image:'/images/generated/structure.webp', headline:'A stronger foundation for project delivery.', description:'Structural drafting, modeling, detailing, and documentation support for consultants, contractors, and engineering firms.', topics:['Structural CAD drafting','Structural BIM modeling','Foundation drawings','Structural framing plans','Reinforcement detailing','Structural shop drawings'], approach:'Our documentation workflows follow engineer-provided design information, project specifications, and applicable drafting and modeling standards.', note:'Engineering calculations, design approvals, and professional sign-offs are undertaken by appropriately qualified professionals as required.' },
]
export const industries = ['Renewable Energy','Architecture & Construction','Commercial & Residential Buildings','Infrastructure Development','Engineering Consultancies','Real Estate Development','Industrial & Manufacturing Facilities']
export const advantages = [
 ['Flexible engagement models','Choose a defined project scope or dedicated engineering support. Agree capacity, responsibilities, and deliverables around your workload.'],
 ['Structured documentation','Establish drawing conventions, model requirements, references, and handover expectations before execution.'],
 ['Review before delivery','Check deliverables against the agreed scope, drawing standards, and project information, with open questions recorded for resolution.'],
 ['Milestone-based communication','Set review points, update frequency, and communication channels during planning so both teams know what comes next.'],
 ['Coordinated project inputs','Identify the latest reference information, assumptions, and missing inputs before they affect the delivery workflow.'],
 ['Confidentiality by agreement','Discuss document access, sharing methods, and any NDA requirements before exchanging confidential project information.'],
]
export const process = [
 ['Initial enquiry','Share the required service, project stage, location, reference information, and target timeline.'],
 ['Technical discussion','Clarify the engineering scope, available inputs, design responsibilities, and expected deliverables.'],
 ['Scope & proposal','Agree the package, milestones, review criteria, revision allowances, and commercial terms.'],
 ['Kick-off & handover','Confirm reference documents, standards, communication channels, and project responsibilities.'],
 ['Execution & QA review','Develop the agreed deliverables and check them against the project requirements, recording open issues.'],
 ['Delivery & revisions','Submit an organized package, review client feedback, and coordinate revisions within the agreed scope.'],
]
export const articles = [
  {
    title: 'Preparing a rooftop PV package',
    category: 'Solar PV design',
    summary: 'Give your drafting team a usable roof plan, equipment information, and a clear submission scope.',
    body: [
      'Share a current roof plan, site photos, and a marked-up array area.',
      'Include module and inverter data, plus the proposed electrical connection point.',
      'Confirm which drawings the authority or utility needs and who submits them.',
    ],
    source: { label: 'U.S. Department of Energy rooftop solar permitting guide', url: 'https://www.energy.gov/cmei/systems/permitting-and-inspection-rooftop-solar' },
    service: 'solar-pv-design',
  },
  {
    title: 'From clash detection to resolution',
    category: 'BIM & VDC',
    summary: 'Help the right discipline find, review, and close an issue with a clear viewpoint and owner.',
    body: [
      'Record the model revision, level, grid reference, and a saved viewpoint.',
      'Assign an owner and use the status to show what still needs a decision.',
      'Check the revised model before closing the issue.',
    ],
    source: { label: 'Autodesk guidance on assigning clashes and updating their status', url: 'https://help.autodesk.com/cloudhelp/2026/ENU/Navisworks-Clash-Detective/files/GUID-B354BA25-836F-4244-AD5F-1B779B32A4D9.htm' },
    service: 'bim-vdc',
  },
  {
    title: 'Scoping a CAD drafting package',
    category: 'Project delivery',
    summary: 'Start with a defined group of sheets and agree how the first review will work.',
    body: [
      'Send marked-up drawings and one example of your preferred drawing standard.',
      'Agree editable formats, review milestones, and revision allowances before drafting.',
    ],
    service: 'cad-drafting',
  },
  {
    title: 'Reviewing MEP coordination',
    category: 'Building systems',
    summary: 'Review installation space, access, and discipline interfaces alongside geometric conflicts.',
    body: [
      'Start with congested ceilings, risers, and areas that need maintenance access.',
      'Record the location, decision owner, and next action for each issue.',
    ],
    service: 'mep-design',
  },
  {
    title: 'Handing over drawings and models',
    category: 'Quality & handover',
    summary: 'Make it easy for the receiving team to identify the issue version, open decisions, and review files.',
    body: [
      'List the issued files, revisions, and intended use in a drawing or model register.',
      'Include open decisions and confirm which model revision the drawings came from.',
    ],
  },
]
