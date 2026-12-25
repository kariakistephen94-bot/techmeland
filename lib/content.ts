/**
 * Search-facing copy for products and categories: what buyers need to decide,
 * what moves the price, and the questions they ask.
 *
 * It is general buying guidance, not a specification of any model. Have
 * someone technical at Techmeland read it before launch and correct
 * anything that does not match what you supply.
 */

export type Faq = { q: string; a: string };
export type ProductCopy = {
  /** What people type into Google, in the singular. */
  term: string;
  decide: string[];
  price: string;
  faqs: Faq[];
};

export const productCopy: Record<string, ProductCopy> = {
  "ultrasound-imaging-system": {
    term: "Ultrasound machine",
    decide: [
      "Which examinations you will perform: obstetric, abdominal, cardiac, vascular or small parts",
      "Which probes you need. Convex, linear, phased-array and endocavity probes each suit different work",
      "Whether you need colour Doppler, or greyscale imaging is enough",
      "Whether the machine stays in one room or moves between wards",
    ],
    price: "The number and type of probes, Doppler and cardiac options, portable or cart-based format, and whether the unit is new or refurbished have the largest effect on an ultrasound machine's price.",
    faqs: [
      { q: "Which probe do I need for pregnancy scans?", a: "A convex (curved) probe is the usual choice for obstetric and abdominal scanning. An endocavity probe is added for early pregnancy and gynaecology." },
      { q: "Can an ultrasound machine run on a UPS?", a: "Usually, yes. Size the UPS for the machine's rated power and use one that also conditions the voltage. Tell us about your supply and we will include it in the quotation." },
    ],
  },
  "wall-mounted-diagnostic-station": {
    term: "Wall-mounted diagnostic set",
    decide: [
      "Which heads you need: otoscope, ophthalmoscope, or both",
      "Whether to add a wall blood pressure gauge or thermometer",
      "Halogen or LED illumination",
      "The number of consulting rooms to fit out",
    ],
    price: "Price depends on the heads included, LED or halogen lamps, any added gauge or thermometer, and how many rooms you equip in one order.",
    faqs: [
      { q: "Why choose a wall set over a portable set?", a: "A wall set stays charged and in its room, so it is always ready and harder to lose. A portable set suits home visits and ward rounds." },
      { q: "What consumables does it use?", a: "Disposable ear specula and, over time, replacement lamps. Ask us to quote a starter supply with the set." },
    ],
  },
  "digital-blood-pressure-monitor": {
    term: "Digital blood pressure monitor",
    decide: [
      "Cuff sizes. A cuff that is too small or too large gives a wrong reading",
      "Whether it is for clinical use or for patients at home",
      "Battery, mains adapter, or both",
      "Whether you need stored readings for more than one user",
    ],
    price: "Clinical-grade monitors cost more than home models. Extra cuffs, a mains adapter and order quantity also change the price.",
    faqs: [
      { q: "Is an upper-arm monitor better than a wrist monitor?", a: "Upper-arm monitors are generally preferred because wrist readings are more sensitive to arm position." },
      { q: "How often should it be checked?", a: "Follow the manufacturer's calibration interval, and check it against a known-good device if readings look wrong or the monitor has been dropped." },
    ],
  },
  "bedside-patient-monitor": {
    term: "Patient monitor",
    decide: [
      "Which parameters you need. ECG, SpO₂, blood pressure, respiration and temperature are common; capnography and invasive pressure are extras",
      "Adult, paediatric or neonatal accessories",
      "Wall, trolley or bedside mounting",
      "Battery run time, and whether you want a central monitoring station",
    ],
    price: "The number of parameters, screen size, added modules such as EtCO₂, the accessories included and whether the unit is new or refurbished all affect a patient monitor's price.",
    faqs: [
      { q: "What does a 5-parameter patient monitor measure?", a: "Usually ECG and heart rate, oxygen saturation (SpO₂), non-invasive blood pressure, respiration and temperature. Confirm the list for each model, because makers count parameters differently." },
      { q: "Does a patient monitor work during a power cut?", a: "Most have an internal battery for short interruptions. Run time varies by model and falls as the battery ages, so plan for a UPS or inverter in critical areas." },
    ],
  },
  "fingertip-pulse-oximeter": {
    term: "Fingertip pulse oximeter",
    decide: [
      "Adult or paediatric finger size",
      "Spot checks only, or longer monitoring, which needs a different device",
      "Display brightness and direction for the person reading it",
      "How many units each ward or outreach team needs",
    ],
    price: "Build quality, paediatric suitability and order quantity affect the price. Buying for several wards at once usually lowers the unit cost.",
    faqs: [
      { q: "What can make a pulse oximeter read wrongly?", a: "Cold hands, movement, nail polish, bright light and poor circulation can all affect the reading. Readings can also be less accurate on darker skin, so interpret them alongside the patient's condition." },
      { q: "Can it be used for continuous monitoring?", a: "Fingertip units are meant for spot checks. For continuous monitoring with alarms, choose a bedside patient monitor." },
    ],
  },
  "infusion-pump": {
    term: "Infusion pump",
    decide: [
      "Volumetric pump for larger volumes, or syringe pump for small, precise doses",
      "The flow-rate range your wards use",
      "Whether it needs a dedicated giving set or accepts standard ones",
      "Stacking, pole mounting and battery run time",
    ],
    price: "Pump type, drug-library and alarm features, and the cost of compatible giving sets matter most. Compare the running cost of the sets as well as the price of the pump.",
    faqs: [
      { q: "What is the difference between an infusion pump and a syringe pump?", a: "An infusion (volumetric) pump delivers fluid from a bag or bottle. A syringe pump delivers small, precise volumes from a syringe, and is often used in theatre, intensive care and neonatal units." },
      { q: "Do I have to buy a specific giving set?", a: "Some pumps only work accurately with the maker's own sets. Ask before you buy, because this decides your long-term cost." },
    ],
  },
  "surgical-instrument-set": {
    term: "Surgical instrument set",
    decide: [
      "The procedure: general, caesarean, laparotomy, minor surgery, orthopaedic or dental",
      "The instrument list, agreed with your surgeons and theatre nurses",
      "The number of sets needed to cover sterilisation turnaround",
      "Sterilisation trays or containers",
    ],
    price: "The number of instruments, the grade of steel and finish, and whether trays or containers are included decide the price of a set.",
    faqs: [
      { q: "Can I change what is in the set?", a: "Yes. Send us your instrument list with the quote request and we will price that list instead of a standard set." },
      { q: "How many sets should a theatre have?", a: "Enough to cover your daily cases while used sets are cleaned and sterilised. Work backwards from your busiest day and your autoclave cycle time." },
    ],
  },
  "operating-table-and-surgical-light": {
    term: "Operating table and theatre light",
    decide: [
      "Manual, hydraulic or electric table movement",
      "The surgical specialities, and whether you need a C-arm compatible top",
      "Ceiling-mounted or mobile light, and the ceiling height and structure",
      "The safe patient load and the accessories required",
    ],
    price: "Table drive type, accessories, single or double light heads, and the ceiling work needed for installation have the largest effect on cost.",
    faqs: [
      { q: "Can the light be fixed to any ceiling?", a: "No. A ceiling light needs a structure that can carry its weight and movement. We will ask for room dimensions and ceiling details first. A mobile light is the alternative." },
      { q: "Can I buy the table and the light separately?", a: "Yes. Say which one you need in the quote request." },
    ],
  },
  "adjustable-hospital-bed": {
    term: "Hospital bed",
    decide: [
      "Manual (crank) or electric operation",
      "The number of functions: backrest, knee-rest, height and tilt",
      "Side rail type, castors and brakes",
      "Mattress, IV pole and bedside locker, if you need them",
    ],
    price: "Manual or electric operation and the number of functions matter most. Mattresses, side rails, lockers and delivery distance are the next largest costs.",
    faqs: [
      { q: "Is a manual or electric hospital bed better?", a: "Manual beds cost less and need no power. Electric beds make repositioning easier for staff and patients, but need a dependable supply or battery back-up." },
      { q: "What does a 3-function bed do?", a: "It normally adjusts the backrest, the knee-rest and the overall height. Confirm the functions for each model before you order." },
    ],
  },
  "patient-transport-stretcher": {
    term: "Patient transfer stretcher",
    decide: [
      "Fixed or adjustable height",
      "Side rails, IV pole and oxygen cylinder holder",
      "Castor size and central braking for your floors and ramps",
      "Door and lift widths along the routes you use",
    ],
    price: "Height adjustment, the load rating and the accessories fitted are the main price factors.",
    faqs: [
      { q: "What is the difference between a stretcher and a hospital bed?", a: "A stretcher is narrower and built for moving patients between departments. A bed is for longer stays." },
      { q: "Can it be used in the imaging room?", a: "Some stretchers have a radiolucent top for X-ray. None should enter an MRI room unless the maker states it is MRI-safe." },
    ],
  },
  "stereo-microscope": {
    term: "Stereo microscope",
    decide: [
      "Whether you need a stereo microscope, for whole specimens, or a compound microscope, for slides",
      "The magnification range and working distance",
      "Reflected light, transmitted light, or both",
      "A camera port for teaching or records",
    ],
    price: "Zoom range, optical quality, illumination and a camera port or camera affect the price.",
    faqs: [
      { q: "Can I use a stereo microscope for blood films or malaria slides?", a: "No. Those need a compound microscope with high-power and oil-immersion objectives. Tell us the test and we will quote the right type." },
      { q: "What is a stereo microscope used for?", a: "Low-magnification, three-dimensional viewing of specimens, dissection and inspection work." },
    ],
  },
  "benchtop-centrifuge": {
    term: "Laboratory centrifuge",
    decide: [
      "The tube sizes you use and how many you spin at once",
      "Fixed-angle or swing-out rotor",
      "The relative centrifugal force (RCF) your protocols state, not only the rpm",
      "Whether samples need refrigeration",
    ],
    price: "Capacity, maximum speed, refrigeration and extra rotors or adapters decide the price.",
    faqs: [
      { q: "What is the difference between rpm and RCF?", a: "Rpm is how fast the rotor turns. RCF is the force on the sample, which also depends on the rotor's radius. Protocols should be matched by RCF." },
      { q: "Why does a centrifuge need balancing?", a: "Tubes must be loaded in balanced pairs. An unbalanced load causes vibration that can damage the machine and the samples." },
    ],
  },
  "examination-gloves": {
    term: "Examination gloves",
    decide: [
      "Nitrile or latex. Nitrile avoids latex allergy",
      "Powder-free or powdered",
      "The mix of sizes across your staff",
      "Monthly usage, so deliveries can be scheduled",
    ],
    price: "Material, thickness, pack size and carton quantity set the price per pair.",
    faqs: [
      { q: "Are examination gloves the same as surgical gloves?", a: "No. Examination gloves are usually non-sterile and for general clinical tasks. Surgical gloves are sterile, individually sized and for operations." },
      { q: "Can I order gloves in bulk?", a: "Yes. State the material, sizes and number of cartons in the quote request." },
    ],
  },
  "face-masks-and-sample-collection-tubes": {
    term: "Face masks and blood collection tubes",
    decide: [
      "Mask type: surgical mask or filtering respirator",
      "The tube types your laboratory needs for each test",
      "Tube volumes, and whether you also need needles and holders",
      "Shelf life against how fast you use stock",
    ],
    price: "Mask grade, tube type and volume, and carton quantity affect the price. Check expiry dates when you compare offers.",
    faqs: [
      { q: "What do the tube cap colours mean?", a: "They show the additive inside, which decides which tests the tube suits. Colours can vary by maker, so check the label and your laboratory's own guide." },
      { q: "Can I order masks and tubes separately?", a: "Yes. List the quantities of each in your request." },
    ],
  },
  "diagnostic-imaging-system": {
    term: "Diagnostic imaging system",
    decide: [
      "The type of imaging your patients need, and the expected number of scans",
      "Room size, floor loading, shielding and access route",
      "Power supply, cooling and back-up",
      "Service cover, training and image storage",
    ],
    price: "The system itself is one part of the cost. Room preparation, shielding, power, installation, training and service cover should all be in the budget.",
    faqs: [
      { q: "What should be ready before installation?", a: "The room layout, shielding where radiation is used, power, cooling and an access route for delivery. We will ask for site details before quoting." },
      { q: "Do I need approval to operate it?", a: "Equipment that uses radiation is regulated in Nigeria by the Nigerian Nuclear Regulatory Authority. Confirm its current licensing requirements before you commit to a site." },
    ],
  },
  "compressor-nebuliser": {
    term: "Nebuliser machine",
    decide: [
      "Clinic use or home use, which decides how heavily it will be worked",
      "Adult and child masks, and a mouthpiece",
      "Noise level, if it will be used for children or at night",
      "Spare masks, tubing and filters",
    ],
    price: "Duty rating, the accessories included and order quantity affect the price.",
    faqs: [
      { q: "What is the difference between a compressor and a mesh nebuliser?", a: "A compressor nebuliser uses air pressure and is robust and widely used. A mesh nebuliser is smaller and quieter, and usually costs more." },
      { q: "How often should the mask and tubing be replaced?", a: "Follow the maker's instructions. In a clinic, do not share masks between patients unless they are designed to be reprocessed." },
    ],
  },
  "oxygen-flowmeter-and-regulator": {
    term: "Oxygen flowmeter and regulator",
    decide: [
      "Wall outlet or cylinder supply, which need different fittings",
      "The outlet standard installed in your hospital",
      "The flow range, including low-flow for newborns",
      "Whether you need humidifier bottles",
    ],
    price: "Fitting type, flow range and included accessories set the price.",
    faqs: [
      { q: "How do I know which fitting I need?", a: "Send us a clear photo of the wall outlet or cylinder valve with your request. Fittings are not interchangeable between standards." },
      { q: "Can one regulator be used for wall and cylinder oxygen?", a: "No. A cylinder needs a regulator to reduce its high pressure. Piped oxygen is already at low pressure and needs a flowmeter with the matching probe." },
    ],
  },
  "anaesthesia-workstation": {
    term: "Anaesthesia machine",
    decide: [
      "The ventilation modes your anaesthetists use",
      "Vaporisers for the agents you stock",
      "Built-in or separate patient and gas monitoring",
      "Your gas supply: piped, cylinder, or both",
    ],
    price: "Ventilator features, the number of vaporisers, built-in monitoring and service cover have the largest effect on price.",
    faqs: [
      { q: "Can it run from cylinders if piped gas fails?", a: "Most workstations accept back-up cylinders. Tell us which gases you have piped so the correct yokes and hoses are quoted." },
      { q: "Is staff training available?", a: "Ask for training in your quote request and we will confirm what can be provided for the model you choose." },
    ],
  },
};

/** For products added in the dashboard that have no entry above yet. */
export const copyFor = (slug: string, name: string): ProductCopy => productCopy[slug] ?? {
  term: name,
  decide: ["What it will be used for, and by whom", "How many you need, and where they will be used", "The space, power supply and accessories it needs", "Whether you want installation, training or servicing"],
  price: "The model, configuration, accessories, quantity and delivery location all affect the price.",
  faqs: homeFaqs.slice(0, 2),
};

export const categoryCopy: Record<string, { term: string; intro: string[]; checks: string[] }> = {
  diagnostic: {
    term: "Diagnostic equipment",
    intro: [
      "Diagnostic equipment is what your team reaches for first: scanning a patient, checking blood pressure, or looking in an ear. It is used many times a day, so ease of cleaning and dependable accessories matter as much as features.",
      "Start with the examinations you carry out each week, then choose equipment that covers them. Buying for a future service you have not staffed yet often leaves equipment unused.",
    ],
    checks: ["Consumables and lamps are easy to reorder", "Someone on your team is trained to use it", "The calibration interval is stated"],
  },
  "patient-monitoring": {
    term: "Patient monitoring equipment",
    intro: [
      "Patient monitoring equipment ranges from a fingertip oximeter to a multi-parameter bedside monitor. The right choice depends on how closely each patient needs to be watched, and on how many staff are there to respond to alarms.",
      "In wards with unstable power, battery run time belongs near the top of your list. Ask for the stated run time with all functions switched on.",
    ],
    checks: ["Adult, child and newborn accessories match your patients", "Battery run time covers a changeover to back-up power", "Cables and cuffs can be bought separately"],
  },
  surgical: {
    term: "Surgical equipment",
    intro: [
      "Surgical equipment covers the theatre itself, with its tables and lights, and the instruments used in each procedure. Both are best specified by the people who use them, so involve your surgeons and theatre nurses before you request a price.",
      "For fixed equipment, room measurements come first. Ceiling height, structure and power points decide what can be installed.",
    ],
    checks: ["The instrument list is agreed with your theatre team", "Ceiling and floor details are recorded", "Your autoclave can take the trays"],
  },
  "hospital-furniture": {
    term: "Hospital furniture",
    intro: [
      "Hospital furniture includes ward beds, stretchers and the pieces around them. It carries heavy daily use, so frame strength, castors, brakes and wipe-clean surfaces deserve a close look.",
      "Measure doorways, lifts and bed spaces before ordering. A bed that cannot turn into the ward is a costly mistake.",
    ],
    checks: ["Safe working load is stated", "Beds and stretchers fit your doors and lifts", "Spare castors and side rails are available"],
  },
  laboratory: {
    term: "Laboratory equipment",
    intro: [
      "Laboratory equipment should follow your test menu. List the tests you run, the number of samples a day and the tube types you use, and the correct microscope or centrifuge becomes much easier to choose.",
      "Bench space, stable power and a plan for servicing matter for every instrument, however small.",
    ],
    checks: ["Rotors and adapters fit your tubes", "The instrument suits the tests you run", "Voltage protection is planned"],
  },
  consumables: {
    term: "Medical consumables",
    intro: [
      "Medical consumables are the gloves, masks and tubes that a facility cannot open without. The aim is a steady supply at a predictable cost, not a single large purchase.",
      "Work out your monthly usage, add a safety margin, and ask for scheduled deliveries. Always check expiry dates on arrival.",
    ],
    checks: ["Expiry dates allow time to use the stock", "Size mix matches your staff", "Storage is cool, dry and off the floor"],
  },
  imaging: {
    term: "Medical imaging equipment",
    intro: [
      "Medical imaging equipment is a building project as well as a purchase. Room size, shielding, power, cooling and delivery access need to be settled before a system is ordered.",
      "Compare the full cost over several years, including installation, training and service cover, and not only the purchase price.",
    ],
    checks: ["Site drawings are available", "Radiation licensing has been checked where it applies", "Service cover and response time are in writing"],
  },
  respiratory: {
    term: "Respiratory equipment",
    intro: [
      "Respiratory equipment ranges from a clinic nebuliser to a full anaesthesia workstation. The gas supply decides much of the choice: piped or cylinder oxygen, and the outlet standard fitted in your building.",
      "Photograph your wall outlets and cylinder valves before you ask for a price. It prevents the most common ordering mistake.",
    ],
    checks: ["Fittings match your outlets or cylinders", "Masks and tubing are in stock for all patient sizes", "Back-up oxygen is planned"],
  },
};

export const homeFaqs: Faq[] = [
  { q: "How do I get a price for medical equipment?", a: "Send a quote request with the item, the quantity and your location. Prices depend on the model, configuration and delivery, so they are confirmed in a written quotation." },
  { q: "Can I request several items at once?", a: "Yes. Choose “Several products” on the quote form and list everything you need. This works well when you are equipping a new ward or clinic." },
  { q: "What if the item I need isn't listed?", a: "Choose “Something not listed” on the quote form and describe it. The website shows a selection of the equipment types we supply." },
  { q: "What should I check before I buy medical equipment in Nigeria?", a: "Ask for the exact model, its NAFDAC registration status, the warranty terms, who will service it, and how it copes with voltage changes and power cuts." },
];
