/**
 * Catalogue content.
 *
 * IMPORTANT — this is representative placeholder content. Product names
 * are generic equipment types, not real models. No brands, specifications,
 * prices or certifications are stated anywhere; replace each entry with
 * Techmeland's actual catalogue data when it is available.
 *
 * Images are Unsplash photo IDs (free licence), each one checked by eye
 * against the equipment it illustrates. No image is used twice.
 */

export type Category = {
  slug: string;
  name: string;
  short: string;
  description: string;
  image: string;
  imageAlt: string;
  focus?: string;
};

export type Product = {
  slug: string;
  name: string;
  category: string;
  summary: string;
  description: string;
  applications: string[];
  image: string;
  imageAlt: string;
  focus?: string;
  featured?: boolean;
  /** Filled in from the dashboard (lib/catalogue.ts). A price of 0 means "not set". */
  price?: number;
  brand?: string;
  model?: string;
  warrantyMonths?: number;
  specs?: { label: string; value: string }[];
  /** Replaces the usual photo address for products without one in /public/images/products. */
  photo?: string;
};

export type Environment = {
  key: string;
  name: string;
  headline: string;
  description: string;
  categories: string[];
  image: string;
  imageAlt: string;
};

export const images = {
  hero: "1666214280352-db292c05fd80",
  heroAlt: "A modern scanner with a patient table in a bright, minimalist treatment room",
  story: "1777269749032-d8d458ae594d",
  storyAlt: "A bright, empty hospital corridor with seating and an IV stand",
  storyDetail: "1783454975251-8baeadeb91f7",
  storyDetailAlt: "A clean laboratory bench with instruments and glassware",
};

export const categories: Category[] = [
  {
    slug: "diagnostic",
    name: "Diagnostic Equipment",
    short: "Diagnostic",
    description:
      "Examination and point-of-care devices that help clinicians assess patients with confidence.",
    image: "1691935071222-c008a4ccc2ca",
    imageAlt: "An ultrasound system with control console and display",
  },
  {
    slug: "patient-monitoring",
    name: "Patient Monitoring Equipment",
    short: "Patient Monitoring",
    description:
      "Bedside and portable monitors for continuous observation of vital signs.",
    image: "1513224502586-d1e602410265",
    imageAlt: "A patient monitor showing vital-sign waveforms",
  },
  {
    slug: "surgical",
    name: "Surgical Equipment",
    short: "Surgical",
    description:
      "Instruments and operating-room equipment for theatres and procedure rooms.",
    image: "1516549655169-df83a0774514",
    imageAlt: "A modern operating theatre with a surgical table and ceiling-mounted lights",
  },
  {
    slug: "hospital-furniture",
    name: "Hospital Furniture",
    short: "Hospital Furniture",
    description:
      "Beds, stretchers and ward furniture built for patient comfort and daily clinical use.",
    image: "1778151270902-cb0ca572f2ee",
    imageAlt: "An adjustable hospital bed and bedside cabinet in a modern ward room",
  },
  {
    slug: "laboratory",
    name: "Laboratory Equipment",
    short: "Laboratory",
    description:
      "Bench instruments and analytical equipment for clinical and research laboratories.",
    image: "1602052577122-f73b9710adba",
    imageAlt: "A laboratory workbench with a microscope and analytical instruments",
  },
  {
    slug: "consumables",
    name: "Medical Consumables",
    short: "Consumables",
    description:
      "Everyday single-use supplies that keep wards, theatres and clinics running.",
    image: "1561328165-f0b762a9508e",
    imageAlt: "Sterile packs and single-use medical supplies organised in a tray",
  },
  {
    slug: "imaging",
    name: "Imaging Equipment",
    short: "Imaging",
    description:
      "Imaging systems that support accurate diagnosis across clinical specialities.",
    image: "1693264882139-6a308957c9ae",
    imageAlt: "A scanner installed in an imaging suite with ceiling-mounted lights",
  },
  {
    slug: "respiratory",
    name: "Respiratory Equipment",
    short: "Respiratory",
    description:
      "Oxygen therapy, anaesthesia and airway equipment for critical and routine care.",
    image: "1664902273035-82c35762a0b1",
    imageAlt: "An anaesthesia and ventilation workstation with monitor and breathing circuit",
  },
];

export const products: Product[] = [
  {
    slug: "ultrasound-imaging-system",
    name: "Ultrasound Imaging System",
    category: "diagnostic",
    summary: "Cart-based ultrasound for general diagnostic examinations.",
    description:
      "A cart-based ultrasound system suited to general diagnostic work across departments. Techmeland will match probe options and configuration to the examinations your team performs.",
    applications: ["General diagnostic examinations", "Outpatient and ward-based scanning", "Diagnostic centres"],
    image: "1691933880037-ce9d151ab922",
    imageAlt: "Gloved hands operating the control panel of an ultrasound system",
    featured: true,
  },
  {
    slug: "wall-mounted-diagnostic-station",
    name: "Wall-Mounted Diagnostic Station",
    category: "diagnostic",
    summary: "Otoscope and ophthalmoscope set for examination rooms.",
    description:
      "An integrated wall station that keeps core examination instruments charged, organised and within reach in consulting and examination rooms.",
    applications: ["Consulting rooms", "Emergency and triage bays", "Outpatient clinics"],
    image: "1766299892549-b56b257d1ddd",
    imageAlt: "A wall-mounted diagnostic set with otoscope and ophthalmoscope handles",
  },
  {
    slug: "digital-blood-pressure-monitor",
    name: "Digital Blood Pressure Monitor",
    category: "diagnostic",
    summary: "Automatic upper-arm monitor with a clear digital display.",
    description:
      "An automatic upper-arm blood pressure monitor for quick, repeatable readings during routine observation and screening.",
    applications: ["Routine observations", "Screening programmes", "Clinics and general practice"],
    image: "1615486511484-92e172cc4fe0",
    imageAlt: "A digital blood pressure monitor with an upper-arm cuff",
  },
  {
    slug: "bedside-patient-monitor",
    name: "Bedside Patient Monitor",
    category: "patient-monitoring",
    summary: "Multi-parameter monitoring for wards and critical care.",
    description:
      "A bedside monitor for continuous observation of patient vital signs. Parameter modules and mounting options are confirmed against your clinical requirements at quotation.",
    applications: ["General wards", "High-dependency and critical care", "Recovery areas"],
    image: "1746842419525-9db17f434859",
    imageAlt: "A bedside patient monitor on a mount with connected cables",
    featured: true,
  },
  {
    slug: "fingertip-pulse-oximeter",
    name: "Fingertip Pulse Oximeter",
    category: "patient-monitoring",
    summary: "Compact spot-check device for oxygen saturation and pulse.",
    description:
      "A portable fingertip oximeter for fast spot checks of oxygen saturation and pulse rate at the bedside or in the community.",
    applications: ["Spot-check observations", "Outpatient assessment", "Community and home visits"],
    image: "1615486511262-c7b5c7f42b14",
    imageAlt: "A fingertip pulse oximeter on a patient's finger",
  },
  {
    slug: "infusion-pump",
    name: "Infusion Pump",
    category: "patient-monitoring",
    summary: "Controlled delivery of fluids and medication at the bedside.",
    description:
      "A bedside infusion pump for controlled fluid and medication delivery. Techmeland will advise on stacking, mounting and accessory options for your wards.",
    applications: ["General wards", "Critical care", "Theatre recovery"],
    image: "1605654580413-5a7f24649936",
    imageAlt: "Stacked infusion pumps with illuminated displays",
  },
  {
    slug: "surgical-instrument-set",
    name: "Surgical Instrument Set",
    category: "surgical",
    summary: "Stainless-steel scissors, forceps and clamps for theatre use.",
    description:
      "Reusable stainless-steel instruments supplied as sets for general and speciality procedures. Set composition is agreed with your theatre team.",
    applications: ["Operating theatres", "Minor procedure rooms", "Sterile services departments"],
    image: "1727830968636-3a1b507bd601",
    imageAlt: "Stainless-steel surgical scissors and forceps laid out on a sterile blue drape",
    featured: true,
  },
  {
    slug: "operating-table-and-surgical-light",
    name: "Operating Table & Surgical Light",
    category: "surgical",
    summary: "Core theatre equipment for a fully fitted operating room.",
    description:
      "An operating table paired with ceiling-mounted surgical lighting for a complete theatre set-up. Configuration depends on room layout and surgical speciality.",
    applications: ["Operating theatres", "Day-surgery units", "Procedure rooms"],
    image: "1551076805-e1869033e561",
    imageAlt: "A white operating room with a surgical table and overhead surgical light",
  },
  {
    slug: "adjustable-hospital-bed",
    name: "Adjustable Hospital Bed",
    category: "hospital-furniture",
    summary: "Profiling ward bed with side rails and adjustable positions.",
    description:
      "An adjustable ward bed designed for patient comfort and safer handling for care teams. Mattress and accessory options are quoted alongside.",
    applications: ["General wards", "Private rooms", "Long-term care"],
    image: "1710074213379-2a9c2653046a",
    imageAlt: "An adjustable hospital bed with side rails in a patient room",
    featured: true,
  },
  {
    slug: "patient-transport-stretcher",
    name: "Patient Transport Stretcher",
    category: "hospital-furniture",
    summary: "Mobile stretcher for safe transfers between departments.",
    description:
      "A mobile stretcher trolley for moving patients between emergency, imaging, theatre and ward areas.",
    applications: ["Emergency departments", "Theatre transfer", "Imaging departments"],
    image: "1628372095387-017d1099fc19",
    imageAlt: "A patient transport stretcher parked in a hospital corridor",
  },
  {
    slug: "stereo-microscope",
    name: "Stereo Microscope",
    category: "laboratory",
    summary: "Bench microscope for routine laboratory examination.",
    description:
      "A bench-top stereo microscope for routine laboratory examination and teaching. Optics and illumination options are confirmed at quotation.",
    applications: ["Clinical laboratories", "Teaching laboratories", "Research settings"],
    image: "1526930382372-67bf22c0fce2",
    imageAlt: "A white stereo microscope on a clean white surface",
    featured: true,
  },
  {
    slug: "benchtop-centrifuge",
    name: "Benchtop Centrifuge",
    category: "laboratory",
    summary: "Compact centrifuge for routine sample preparation.",
    description:
      "A compact bench-top centrifuge for routine sample separation. Rotor type and capacity are matched to your laboratory's workload.",
    applications: ["Clinical laboratories", "Sample collection centres", "Research laboratories"],
    image: "1748278739348-d9886621530f",
    imageAlt: "The open rotor chamber of a benchtop laboratory centrifuge",
  },
  {
    slug: "examination-gloves",
    name: "Examination Gloves",
    category: "consumables",
    summary: "Single-use gloves for examination and general clinical tasks.",
    description:
      "Single-use examination gloves supplied in bulk for wards, clinics and laboratories. Material and size ranges are available on request.",
    applications: ["Wards and clinics", "Laboratories", "Infection prevention and control"],
    image: "1584820927498-cfe5211fd8bf",
    imageAlt: "A clinician putting on blue examination gloves",
  },
  {
    slug: "face-masks-and-sample-collection-tubes",
    name: "Face Masks & Sample Collection Tubes",
    category: "consumables",
    summary: "Routine protective and specimen-collection supplies.",
    description:
      "Everyday protective and specimen-collection consumables supplied to keep clinical areas and phlebotomy services stocked.",
    applications: ["Phlebotomy services", "Outpatient clinics", "Ward stock rooms"],
    image: "1605176173609-a0067079b419",
    imageAlt: "Surgical face masks beside colour-capped sample collection tubes",
  },
  {
    slug: "diagnostic-imaging-system",
    name: "Diagnostic Imaging System",
    category: "imaging",
    summary: "Gantry-based imaging for hospitals and diagnostic centres.",
    description:
      "A gantry-based imaging system for hospital radiology departments and stand-alone diagnostic centres. Supply is scoped around your site, room and service requirements.",
    applications: ["Radiology departments", "Diagnostic centres", "Speciality hospitals"],
    image: "1666214282459-c7dff167ecc0",
    imageAlt: "The gantry and patient table of a large imaging system",
    featured: true,
  },
  {
    slug: "compressor-nebuliser",
    name: "Compressor Nebuliser",
    category: "respiratory",
    summary: "Aerosol therapy unit with mask and tubing.",
    description:
      "A compressor nebuliser for delivering aerosol therapy in clinical and home-care settings, supplied with mask and tubing.",
    applications: ["Respiratory clinics", "Paediatric and general wards", "Home care"],
    image: "1615486510988-2c6ecc66ceba",
    imageAlt: "A compressor nebuliser with tubing and a face mask",
  },
  {
    slug: "oxygen-flowmeter-and-regulator",
    name: "Oxygen Flowmeter & Regulator",
    category: "respiratory",
    summary: "Wall-outlet oxygen delivery for bedside therapy.",
    description:
      "A wall-outlet flowmeter and regulator for controlled bedside oxygen delivery from a piped medical gas supply.",
    applications: ["General wards", "Emergency departments", "Recovery areas"],
    image: "1648224395403-64ccaba16e48",
    imageAlt: "An oxygen flowmeter and regulator mounted at a hospital bedside",
  },
  {
    slug: "anaesthesia-workstation",
    name: "Anaesthesia Workstation",
    category: "respiratory",
    summary: "Integrated anaesthesia delivery and ventilation for theatres.",
    description:
      "An integrated workstation combining anaesthesia delivery, ventilation and monitoring for operating theatres.",
    applications: ["Operating theatres", "Day-surgery units", "Procedure suites"],
    image: "1664902265139-934219cee42f",
    imageAlt: "An anaesthesia workstation with a monitor and breathing system",
  },
];

export const environments: Environment[] = [
  {
    key: "hospitals",
    name: "Hospitals",
    headline: "Equipment across every ward and department.",
    description:
      "From ward furniture to theatre and critical-care equipment, Techmeland helps hospitals source what each department needs through a single supply partner.",
    categories: ["hospital-furniture", "patient-monitoring", "surgical", "respiratory"],
    image: "1778151270757-f3793f65e2de",
    imageAlt: "A hospital ward with several adjustable beds and bedside equipment",
  },
  {
    key: "diagnostic-centres",
    name: "Diagnostic Centres",
    headline: "Technology that supports confident diagnosis.",
    description:
      "Imaging and diagnostic equipment selected around the examinations you offer, the space you have and the throughput you expect.",
    categories: ["imaging", "diagnostic"],
    image: "1691933880096-4046bc9e2fa0",
    imageAlt: "A sonographer's gloved hands on the controls of an ultrasound system",
  },
  {
    key: "laboratories",
    name: "Medical Laboratories",
    headline: "Instruments for accurate, dependable results.",
    description:
      "Bench equipment and day-to-day consumables for clinical laboratories, sample collection points and research teams.",
    categories: ["laboratory", "consumables"],
    image: "1646956141271-05281b4ef472",
    imageAlt: "A laboratory bench set up with pipettes, racks and analytical equipment",
  },
  {
    key: "clinics",
    name: "Clinics",
    headline: "Practical equipment for everyday care.",
    description:
      "Examination, diagnostic and treatment-room essentials sized for outpatient clinics and private practices.",
    categories: ["diagnostic", "consumables", "hospital-furniture"],
    image: "1665231795856-769fb08a90bc",
    imageAlt: "A calm clinic treatment room with an examination couch and storage",
  },
  {
    key: "professionals",
    name: "Healthcare Professionals",
    headline: "Reliable tools for individual practitioners.",
    description:
      "Personal diagnostic instruments and portable devices for doctors, nurses and allied health professionals.",
    categories: ["diagnostic", "patient-monitoring"],
    image: "1763070282903-cbe9922ab7ab",
    imageAlt: "A stethoscope photographed on a white background",
  },
];

/** Product photos are served from our own domain with descriptive file names. */
export const productImage = (p: Product) => p.photo ?? `/images/products/${p.slug}.jpg`;
/** "₦1,250,000", or nothing while no price is set. */
export const naira = (p: Product) => (p.price && p.price > 0 ? `₦${p.price.toLocaleString("en-NG", { maximumFractionDigits: 2 })}` : "");
/** Products with a background-free photo in /public/images/cutouts, shown on the homepage. */
export const showcase = ["stereo-microscope", "bedside-patient-monitor", "anaesthesia-workstation"];
/** Products with a 3D model in lib/models3d.ts, shown at the top of the homepage. The first one also needs its opening picture in /public/images/3d. */
export const showroom = ["bedside-patient-monitor", "stereo-microscope", "adjustable-hospital-bed"];
export const cutoutImage = (slug: string) => `/images/cutouts/${slug}.webp`;
/** Asks for a sensibly sized copy: the originals are several megabytes and time out on slower connections. */
export const unsplash = (id: string) => `https://images.unsplash.com/photo-${id}?w=1400&q=75&fm=jpg&fit=max`;

export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);
export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const productsIn = (slug: string, list = products) => list.filter((p) => p.category === slug);
