/** Buying guides. Written as general guidance; have a technical colleague review them before launch. */
export type Block = { h?: string; p?: string; list?: string[]; link?: { text: string; href: string } };
export type Guide = { slug: string; title: string; metaTitle: string; description: string; image: string; published: string; related: string[]; blocks: Block[] };

export const guides: Guide[] = [
  {
    slug: "equipment-checklist-for-a-new-clinic-in-nigeria",
    title: "Equipment checklist for opening a clinic in Nigeria",
    metaTitle: "Clinic Equipment List: Opening a Clinic in Nigeria",
    description: "A room-by-room list of equipment for a new clinic in Nigeria, what to buy first, and how to plan for power, servicing and NAFDAC checks.",
    image: "digital-blood-pressure-monitor",
    published: "2026-12-24",
    related: ["digital-blood-pressure-monitor", "adjustable-hospital-bed", "wall-mounted-diagnostic-station"],
    blocks: [
      { p: "A new clinic rarely needs everything on day one. The safest way to plan is room by room, starting with the services you will offer in your first three months. This list covers the equipment most outpatient clinics consider. Your own list depends on your services and on what your state requires for registration, so check that first." },
      { h: "Consulting room", list: ["Examination couch and step", "Digital blood pressure monitor with more than one cuff size", "Diagnostic set: otoscope and ophthalmoscope", "Stethoscope, thermometer and weighing scale", "Pulse oximeter", "Handwashing point, gloves and sharps container"] },
      { h: "Treatment and observation room", list: ["One or more hospital beds with side rails", "IV stands and giving sets", "Nebuliser with adult and child masks", "Oxygen supply with the correct regulator or flowmeter", "Dressing trolley and minor instrument set", "Emergency tray, agreed with your clinical lead"] },
      { h: "Side laboratory", p: "Begin with the tests you will run daily. Many clinics start with a compound microscope, a small centrifuge, rapid tests and blood collection tubes, and send other samples to a partner laboratory.", link: { text: "See laboratory equipment", href: "/categories/laboratory" } },
      { h: "What to buy first", p: "Split the list into three groups: what you need to open safely, what you need in the first six months, and what depends on patient numbers. Request prices for the first two together. You will see the full cost, and the supplier can plan one delivery." },
      { h: "Plan for power before you order", p: "Mains electricity in Nigeria is 230 V, 50 Hz. Confirm that every item is rated for it, then plan for voltage changes and outages. Sensitive equipment usually needs a stabiliser or a UPS. Ask for the power rating of each item so your electrician or solar installer can size the back-up correctly." },
      { h: "Check registration and servicing", p: "NAFDAC's guidelines state that medical devices must be registered before they are distributed or used in Nigeria. Ask each supplier for the registration status of the exact model. Also ask who will repair it, where spare parts come from and what the warranty excludes.", link: { text: "Read NAFDAC's medical device guidelines (PDF)", href: "https://nafdac.gov.ng/wp-content/uploads/Files/Resources/Guidelines/DR_And_R_Guidelines/Guidelines-for-Registration-of-Medical-Devices-in-Nigeria.pdf" } },
      { h: "Send one clear request", p: "A good request names the item, quantity, intended use, delivery location and date. It gets you a faster and more accurate price than asking for “a full clinic package”." },
    ],
  },
  {
    slug: "how-to-choose-a-patient-monitor",
    title: "How to choose a patient monitor",
    metaTitle: "How to Choose a Patient Monitor: Buyer's Guide",
    description: "Which parameters you need, how to compare battery life and accessories, and the questions to ask before you buy a patient monitor in Nigeria.",
    image: "bedside-patient-monitor",
    published: "2026-12-24",
    related: ["bedside-patient-monitor", "fingertip-pulse-oximeter", "infusion-pump"],
    blocks: [
      { p: "Two patient monitors can look alike and differ widely in price. The difference is usually in the parameters they measure, the accessories in the box and the support behind them. Work through these questions before you compare prices." },
      { h: "Which parameters do you need?", p: "A basic multi-parameter monitor usually covers ECG and heart rate, oxygen saturation, non-invasive blood pressure, respiration and temperature. Theatre and intensive care may also need capnography (EtCO₂) or invasive blood pressure. Ask your clinical lead to list what will be used, not what might be useful one day." },
      { h: "Who are your patients?", p: "Adult, child and newborn patients need different cuffs and sensors, and sometimes different settings. If you treat all three, ask for a price that includes accessories for each." },
      { h: "Where will it be used?", list: ["Ward: clear alarms, simple controls and a wall or trolley mount", "Theatre: a readable screen from a distance and EtCO₂ if anaesthesia is given", "Transfer: low weight, a carrying handle and longer battery run time", "Several beds: ask whether a central station can be added later"] },
      { h: "How long does the battery last?", p: "Ask for the run time with all functions on, and the cost of a replacement battery. A battery loses capacity with age. In critical areas, connect monitors to a UPS or inverter rather than relying on the internal battery." },
      { h: "New or refurbished?", p: "Refurbished monitors cost less, and can be a fair choice if you know who refurbished the unit, what was replaced and what warranty applies. Ask for a recent test report. Avoid any unit whose cables and sensors are no longer made." },
      { h: "Questions to ask the supplier", list: ["What is the exact model, and is it registered with NAFDAC?", "Which accessories are included?", "What do replacement SpO₂ sensors, ECG leads and cuffs cost?", "Who repairs it, and how long does that usually take?", "Is staff training included?"] },
      { h: "Compare the full cost", p: "Add three years of sensors, cuffs, leads and a battery to the purchase price. A cheaper monitor with expensive accessories can cost more to own.", link: { text: "See patient monitoring equipment", href: "/categories/patient-monitoring" } },
    ],
  },
  {
    slug: "manual-or-electric-hospital-bed",
    title: "Manual or electric hospital bed: which should you buy?",
    metaTitle: "Manual vs Electric Hospital Bed: Which to Buy",
    description: "Compare manual and electric hospital beds on cost, power, staff effort and maintenance, and learn what to measure before you order for your ward.",
    image: "adjustable-hospital-bed",
    published: "2026-12-24",
    related: ["adjustable-hospital-bed", "patient-transport-stretcher", "bedside-patient-monitor"],
    blocks: [
      { p: "For many Nigerian wards the honest answer is a mix: manual beds for most patients and electric beds where patients are moved often. Here is how to decide the split." },
      { h: "Choose manual beds when", list: ["Power is unreliable and back-up is limited", "Patients are mostly short-stay and able to move", "You need the largest number of beds for your budget", "You want simple repairs with few parts"] },
      { h: "Choose electric beds when", list: ["Patients need frequent repositioning", "Staff numbers are low for the number of patients", "Patients can safely adjust the bed themselves", "The ward has dependable power or battery back-up"] },
      { h: "What the number of functions means", p: "A function is one movement. A 2-function bed usually moves the backrest and knee-rest. A 3-function bed usually adds height. Beds with 5 functions often add tilt in both directions. Makers count differently, so ask for the list of movements." },
      { h: "Measure before you order", list: ["Doorways, corridors and lifts along the full delivery route", "Bed spaces, including room for staff on both sides", "Mattress size, so that sheets and replacements fit", "Power points beside each electric bed"] },
      { h: "Look at the parts that wear out", p: "Castors, brakes, side-rail latches and hand controls fail first. Ask whether each can be bought separately, and what the safe working load is. Check that surfaces can be cleaned with the disinfectant your hospital uses." },
      { h: "Ask what is included", p: "A quoted price may or may not include the mattress, side rails, IV pole and bedside locker. Ask for each to be listed on its own line so that you can compare offers fairly.", link: { text: "See hospital furniture", href: "/categories/hospital-furniture" } },
    ],
  },
];
export const getGuide = (slug: string) => guides.find((g) => g.slug === slug);
