# Slonix Solutions website rebuild brief

Use this document in a new chat to build an original website for Slonix Solutions. Use the company facts, copy, service catalog, sample briefs, and visual direction below. Choose a fresh layout and implementation.

## Business and audience

Slonix Solutions is a Bengaluru-based engineering services firm providing design, drafting, modeling, coordination, and technical documentation support for energy and building projects. Lead with Solar PV Design and BIM & VDC. The audience includes solar installers and EPC contractors, engineering consultants, architects, contractors, and design and construction teams. The primary action is to submit a project brief. The secondary action is to explore illustrative work samples.

- Website domain `slonixsolutions.in`
- Email `slonixbim.team@gmail.com`
- Phone `+91 8431752365`
- Office [BHIVE Workspace HSR 27th Main](https://maps.app.goo.gl/28VR1idDHwAdj7S66), Bengaluru, India
- Engagement options include defined-scope projects and dedicated engineering support. International coordination, availability, responsibilities, timeline, and review criteria are agreed during planning.

## Visual direction

Use a clean engineering editorial style. Pair deep navy `#111827` with white `#FFFFFF`, light neutral `#F5F5F6`, muted slate `#64666D`, and warm orange accents `#F14625`, `#FF8C42`, and `#B63218`. Use an editorial geometric sans for headlines, a readable sans for body text, and limited monospaced labels on drawings. Use an approved Slonix logo and real project imagery where available. Label illustrative and AI-generated work accurately. Place subtle drafting grids on drawings, give samples generous whitespace, and use a clear orange primary action with an arrow and a distinct outline secondary action.

Reveal text progressively as sections enter the viewport. Headings and short lines can read like fast typing, with a quick line-by-line reveal for longer copy. Keep the text accessible and layout stable. Use restrained image wipes and subtle interaction transitions. Respect reduced-motion preferences for the text and scroll effects. Keep the engineering hero video muted, autoplaying, inline, and continuously looping. Use the poster as the loading and playback fallback.

## Pages and content structure

- **Home** opens with “Solar PV design and BIM coordination.” Supporting copy reads “Drawing packages for solar installers and EPCs. Building models and clash review for design and construction teams.” Provide **Send a Project Brief**, **View Sample Deliverables**, and direct links to both specialist services. Follow with Specialist expertise, Sample deliverables, Engineering services, and Project enquiry.
- **Services** presents the seven services in the catalog below. Each detail page includes scope, typical deliverables, client inputs, review and handover, applicable sectors, a sample, and a service-prefilled enquiry link. Use **View All Engineering Services** as the directory link label.
- **Work samples** showcases illustrative briefs. Feature a commercial rooftop PV drawing package and an office BIM coordination review. Use the demonstration sheets as the visual reference. Label each as an illustrative example. Link to the full sheet and provide an expandable brief.
- **About** covers the firm, industries, delivery options, quality checks, the six-step delivery process, international support, and client FAQs.
- **Insights** includes the five short articles supplied below. Preserve existing source attribution where present.
- **Project enquiry** asks for name, work email, company, and project brief. Optional fields cover the service, project location, project type, and target date or timeline. Capture `utm_source`, `utm_medium`, and `utm_campaign` on campaign links. The form should confirm success or explain a failed submission and preserve entered data. A static review build may prepare an email draft. Production email delivery requires server-side credentials supplied independently.

## Featured sample sheets

- **Commercial rooftop PV drawing package** includes PV-01 roof plan and module layout, PV-02 inverter and equipment locations, and PV-03 electrical single-line diagram. Existing sheet `public/work-samples/rooftop-pv.html`.
- **Office building BIM coordination review** records a supply duct crossing a structural beam in the Level 2 east corridor. Proposed action is to review an alternate route with the MEP team. Existing sheet `public/work-samples/office-bim.html`.

## Asset handoff

Attach the approved images and sample sheets separately when starting the new chat. The source checkout holds the logo at `public/images/slonix-logo.png`, a static hero image at `public/images/construction-poster.jpg`, service and editorial WebPs in `public/images/generated/`, and both demonstration pages with their shared CSS in `public/work-samples/`. Use these as available inputs for the fresh site. Existing imagery and examples do not establish a client relationship or completed project. Confirm qualified-professional sign-off and submission responsibilities where applicable.

## Source content and data

The following data supplies copy and facts for a fresh build.

### Company, service summaries, process, and insights

```js
export const company = {
  email: 'slonixbim.team@gmail.com', phone: '+91 8431752365', telephone: '+918431752365',
  address: 'BHIVE Workspace HSR 27th Main',
  mapsUrl: 'https://maps.app.goo.gl/28VR1idDHwAdj7S66',
  heroVideo: '/videos/construction_bg.mp4',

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
```

### Service detail, sample briefs, and FAQs

```js
export const serviceDetails = {
  'solar-pv-design': {
    scope: 'Drawing and documentation support for solar PV projects, developed from the site information, equipment selections, and design criteria supplied by your team.',
    deliverables: ['Site and roof layout drawings with module arrangements', 'Electrical single line diagrams and equipment layouts', 'A coordinated drawing package for client review and permit submission support'],
    inputs: ['Site survey, roof plans, and available photographs', 'Module, inverter, and equipment information', 'Design criteria, jurisdictional requirements, and drawing standards'],
    sectors: ['Solar developers', 'Installers & EPC contractors', 'Renewable energy consultants'],
    projectFit: [
      ['Project and jurisdiction', 'Share the installation type, location, and submission authority. We’ll confirm whether the requested drawing scope fits the project before quoting.'],
      ['Drawing handover', 'Agree the drawing register, equipment references, and the required editable and review formats. Identify who will review and submit the package.'],
      ['Engineering review', 'Confirm who is responsible for design approvals, permit submissions, and any required professional sign-off.'],
    ],
    sample: 'Commercial rooftop PV drawing package', sampleScope: 'Use the roof survey and selected module and inverter data to lay out a warehouse rooftop array around skylights and access routes. Show inverter locations and document the connection to the building electrical system on a single-line diagram.',
    review: 'Check drawing references, equipment consistency, layout annotations, and the agreed submission checklist. Final design decisions and approvals remain with the responsible professionals.',
  },
  'bim-vdc': {
    scope: 'Architectural, structural, and MEP modeling with coordination support. Model responsibilities and the required level of development are agreed before work starts.',
    deliverables: ['Discipline models developed to the agreed modeling scope', 'Coordination issue records and clash review outputs', 'Model-based drawing views, schedules, and documentation'],
    inputs: ['Current architectural, structural, and MEP reference drawings', 'BIM standards, coordinates, and agreed level of development', 'Model exchange requirements and coordination responsibilities'],
    sectors: ['Architectural practices', 'Building contractors', 'Engineering consultancies'],
    projectFit: [
      ['Model scope', 'Identify the architecture, structure, and building services disciplines in scope. Agree the level of development, coordinates, and model ownership for each discipline.'],
      ['Software and exchange', 'Share your authoring tools and versions. We’ll confirm which native files, model exchange formats, and drawing exports the team can support.'],
      ['Coordination handover', 'Agree the clash rules, issue format, review cycle, and who approves changes. The handover can include model views, issue records, schedules, and the agreed model files.'],
    ],
    sample: 'Office building BIM coordination review', sampleScope: 'Combine architectural, structural, and MEP models for an office fit-out. Document a supply duct crossing a structural beam with a marked-up model view, issue location, and proposed routing options for the design team to review.',
    review: 'Review model alignment, discipline interfaces, agreed modeling requirements, and the status of coordination issues. Resolution decisions are coordinated with the responsible design team.',
  },
  'cad-drafting': {
    scope: 'Prepare, update, and organize technical drawings from sketches, markups, approved design information, and existing drawing records.',
    deliverables: ['Dimensioned and annotated 2D drawing sheets', 'Shop or as-built drawings within the agreed scope', 'Drawing conversions, revisions, and organized drawing registers'],
    inputs: ['Source sketches, markups, or existing drawing files', 'Layer, title block, dimension, and annotation standards', 'Approved design inputs and required revision records'],
    sectors: ['Engineering consultancies', 'Construction contractors', 'Industrial & manufacturing facilities'],
    sample: 'A coordinated construction drawing set', sampleScope: 'Illustrative brief: translate a marked-up floor plan into an organized drawing sheet, with consistent layers, dimensions, references, and revision identification.',
    review: 'Check drawing completeness, dimensions, layer conventions, sheet references, and revision consistency against the supplied information.',
  },
  'mep-design': {
    scope: 'Drafting, modeling, and documentation for mechanical, electrical, plumbing, and fire protection layouts, coordinated with architectural and structural information.',
    deliverables: ['HVAC, electrical, and plumbing layout drawings', 'Coordinated building service views and issue records', 'MEP shop drawings and installation documentation within the agreed scope'],
    inputs: ['Building plans and current structural information', 'System design criteria, equipment schedules, and engineering inputs', 'Coordination priorities, installation constraints, and drawing standards'],
    sectors: ['Building services consultants', 'MEP contractors', 'Commercial & residential project teams'],
    sample: 'A coordinated building services layout', sampleScope: 'Illustrative brief: review a ceiling zone with ductwork, pipework, and cable routes, record a coordination issue, and prepare a revised layout for review.',
    review: 'Check drawing coordination, equipment references, service routing, and recorded interface issues. System design approvals remain with the responsible qualified professionals.',
  },
  'fire-safety-plans': {
    scope: 'Drafting and organization of fire escape, evacuation, alarm, and life safety documentation using client requirements and project criteria.',
    deliverables: ['Escape route and emergency evacuation drawing layouts', 'Fire protection and alarm device layout documentation', 'An organized life safety drawing package for professional review'],
    inputs: ['Current floor plans, exit locations, and building information', 'Client safety strategy and fire system design inputs', 'Applicable project criteria and reviewing authority requirements'],
    sectors: ['Building consultants', 'Property & facility teams', 'Commercial & residential projects'],
    sample: 'A floor-based evacuation plan scope', sampleScope: 'Illustrative brief: organize supplied floor information, designated routes, exits, and safety equipment into a clear drawing for qualified review.',
    review: 'Check drawing legibility, supplied route and device information, sheet consistency, and the agreed documentation checklist. This support does not replace a professional fire safety assessment.',
  },
  'architectural-design': {
    scope: 'Architectural drafting, digital modeling, detailing, and drawing updates that carry your design intent into coordinated project documentation.',
    deliverables: ['Floor plans, elevations, and sectional drawings', 'Architectural models and detail drawing sheets', 'Organized construction drawing packages and revisions'],
    inputs: ['Design drawings, sketches, and reference models', 'Site information, project specifications, and design intent', 'Drawing standards, detail requirements, and project stage'],
    sectors: ['Architectural practices', 'Real estate developers', 'Construction companies'],
    sample: 'An architectural documentation package', sampleScope: 'Illustrative brief: develop a supplied design concept into related plan, elevation, and section sheets, with consistent references and selected detail callouts.',
    review: 'Check consistency between plans, elevations, sections, and details, alongside drawing references and supplied design requirements.',
  },
  'structural-engineering': {
    scope: 'Structural drafting, BIM modeling, and detailing based on engineer-provided design information for building and construction projects.',
    deliverables: ['Foundation and structural framing drawing sheets', 'Structural models, sections, and detailing outputs', 'Reinforcement or shop drawing documentation within the agreed scope'],
    inputs: ['Approved structural design information and engineering markups', 'Architectural references, grids, levels, and specifications', 'Detailing conventions, drawing standards, and review responsibilities'],
    sectors: ['Structural consultancies', 'Building contractors', 'Fabrication & construction teams'],
    sample: 'A structural framing and detailing scope', sampleScope: 'Illustrative brief: organize engineer-supplied grids, framing information, sections, and connection references into coordinated drawing sheets.',
    review: 'Check grids, levels, member references, detail coordination, and consistency with the engineer-provided inputs. Calculations, design approvals, and sign-offs require appropriately qualified professionals.',
  },
}

export const internationalFaqs = [
  ['How do we start an engineering engagement?', 'Share your service requirement, project stage, available reference information, and target timeline. The next step is a technical discussion to define deliverables, review responsibilities, and a suitable proposal.'],
  ['Can we engage Slonix for a single project or ongoing support?', 'Both project-based outsourcing and dedicated engineering support are available as engagement models. The scope, resource needs, communication routine, and commercial terms are agreed for the engagement.'],
  ['What should we include in a project brief?', 'Include the project location and stage, required services, existing drawings or models, applicable standards, expected deliverables, and target dates. Identify missing information so assumptions can be discussed before work begins.'],
  ['How are quality checks and revisions handled?', 'Agree the drawing or modeling standards, review checklist, milestones, and revision allowances in the scope. Deliverables are checked against those requirements, then submitted for client review. Changes outside the agreed scope are discussed separately.'],
  ['How does international coordination work?', 'Engineering delivery is based in Bengaluru, India. Discuss your time zone, preferred meeting windows, update frequency, and milestone schedule during project planning. Availability is agreed for each engagement; overseas office locations or round-the-clock support are not implied.'],
  ['Can we request confidentiality arrangements or an NDA?', 'Tell the team about your confidentiality requirements before sharing sensitive documents. Any NDA, permitted access, file-sharing method, and document-handling arrangements need to be agreed before an exchange of confidential project information.'],
  ['Which software and deliverable formats can be used?', 'Share your required authoring tools, versions, file formats, and exchange standards with the brief. Compatibility and the final delivery format should be confirmed in the proposal for your specific project.'],
  ['Does the website form submit our enquiry automatically?', 'The form sends your enquiry and displays a confirmation once it is accepted. If confirmation is unavailable, you can open a draft in your email app and send it from there. Arrange document sharing directly with the team.'],
]
```
