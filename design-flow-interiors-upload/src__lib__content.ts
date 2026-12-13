/* ------------------------------------------------------------------ */
/* Projects (sample projects for the demo; photography is sample imagery) */
/* ------------------------------------------------------------------ */

export type Category = "Living spaces" | "Kitchens" | "Bedrooms" | "Whole homes" | "Concepts";

export type Project = {
  slug: string;
  title: string;
  location: string;
  category: Category;
  scope: string;
  year: string;
  size: string;
  summary: string;
  brief: string;
  approach: string;
  outcome: string;
  palette: { name: string; hex: string }[];
  materials: string[];
  images: { src: string; alt: string; w: number; h: number }[];
};

export const projects: Project[] = [
  {
    slug: "sage-and-terracotta-residence",
    title: "Sage & Terracotta Residence",
    location: "Ikoyi, Lagos",
    category: "Living spaces",
    scope: "Full interior design",
    year: "2025",
    size: "280 m²",
    summary: "A family home softened with curved forms, sage velvet and warm terracotta.",
    brief: "A young family wanted a living room that felt relaxed enough for weekday evenings and generous enough for Sunday lunches with grandparents.",
    approach: "We replaced hard corners with a curved sofa that wraps the room, then layered sage, terracotta and oat in velvet, bouclé and wool. A coved ceiling washes the walls in soft light after dark.",
    outcome: "The room now seats twelve without feeling crowded, and the family says it's the first space everyone gravitates to.",
    palette: [
      { name: "Sage", hex: "#7C8A6A" },
      { name: "Terracotta", hex: "#B5583A" },
      { name: "Oat", hex: "#E8DCC8" },
      { name: "Walnut", hex: "#6B4A33" },
      { name: "Brass", hex: "#B08A57" },
    ],
    materials: ["Sage velvet", "Cream bouclé", "Fluted walnut", "Brushed brass", "Hand-tufted wool rug"],
    images: [
      { src: "/images/projects/sage-living.jpg", alt: "Living room with a curved sage velvet sofa, terracotta armchair and a walnut slatted media wall", w: 736, h: 1104 },
      { src: "/images/projects/sage-lounge.jpg", alt: "Open-plan lounge with a curved cream bouclé sofa, rust throw and warm evening lighting", w: 735, h: 490 },
    ],
  },
  {
    slug: "quiet-glow-apartment",
    title: "Quiet Glow Apartment",
    location: "Lekki Phase 1, Lagos",
    category: "Living spaces",
    scope: "Lighting design & styling",
    year: "2025",
    size: "140 m²",
    summary: "An apartment designed around evening light, linen textures and calm.",
    brief: "A busy consultant wanted to come home to somewhere that felt like a deep breath, especially after dark.",
    approach: "We built the scheme around light: concealed strips beneath the seating, low lamps at eye level and candles grouped on trays. Linen, jute and pale oak keep everything soft to the touch.",
    outcome: "Every room now has three lighting moods, set at the touch of a button, from bright morning to late-evening glow.",
    palette: [
      { name: "Linen", hex: "#EFE6D8" },
      { name: "Honey", hex: "#C9A26B" },
      { name: "Pale oak", hex: "#C8A985" },
      { name: "Charcoal", hex: "#2E2B28" },
    ],
    materials: ["Washed linen", "Jute weave", "Pale oak flooring", "Concealed LED strips", "Knitted poufs"],
    images: [
      { src: "/images/projects/glow-living.jpg", alt: "Warm living room at dusk with a low cream sofa, candles and framed botanical prints", w: 736, h: 1313 },
      { src: "/images/projects/glow-lounge.jpg", alt: "Overhead view of a beige sectional with glowing under-lighting and round black side tables", w: 734, h: 660 },
    ],
  },
  {
    slug: "monochrome-calm",
    title: "Monochrome Calm",
    location: "Victoria Island, Lagos",
    category: "Living spaces",
    scope: "Full interior design",
    year: "2024",
    size: "190 m²",
    summary: "Crisp black and white, softened with greenery and a touch of mustard.",
    brief: "A collector of black-and-white photography wanted a home that framed the work without feeling like a gallery.",
    approach: "Clean white walls, slim black metal and a single mustard accent let the photographs lead. Large plants and a soft wool rug stop the palette from feeling cold.",
    outcome: "A calm, bright apartment where the art is the loudest thing in the room.",
    palette: [
      { name: "Chalk", hex: "#F2F1EE" },
      { name: "Graphite", hex: "#3A3A3A" },
      { name: "Ash", hex: "#B9B6B0" },
      { name: "Mustard", hex: "#C49A3A" },
    ],
    materials: ["Performance linen", "Smoked glass", "Powder-coated steel", "Wool flatweave", "Matte porcelain tiles"],
    images: [
      { src: "/images/projects/monochrome-living.jpg", alt: "White living room with a deep white sofa, black and white framed art and a glass coffee table", w: 736, h: 1313 },
      { src: "/images/projects/monochrome-dining.jpg", alt: "Grey sofa, mustard dining chairs and a black fluted media wall under a coved ceiling", w: 736, h: 1104 },
    ],
  },
  {
    slug: "the-emerald-kitchen",
    title: "The Emerald Kitchen",
    location: "Ikeja GRA, Lagos",
    category: "Kitchens",
    scope: "Kitchen design & build",
    year: "2025",
    size: "45 m²",
    summary: "Deep emerald cabinetry, a marble island and light from every angle.",
    brief: "Keen home cooks wanted one large, sociable kitchen in place of two small, dark rooms.",
    approach: "We opened the wall, raised the ceiling to add skylights and centred everything on a four-metre marble island. Emerald cabinetry and brass hardware bring depth to all that light.",
    outcome: "The kitchen is now the heart of the house, with seating for five at the island.",
    palette: [
      { name: "Emerald", hex: "#2F4A3A" },
      { name: "Calacatta", hex: "#EDEBE6" },
      { name: "Brass", hex: "#B8925A" },
      { name: "White oak", hex: "#B98F65" },
    ],
    materials: ["Calacatta-look quartz", "Lacquered cabinetry", "Unlacquered brass", "Wide-plank oak", "Herringbone tile"],
    images: [
      { src: "/images/projects/emerald-kitchen.jpg", alt: "Large kitchen with emerald cabinets, a white marble island, brass lantern and tall windows", w: 736, h: 1308 },
    ],
  },
  {
    slug: "timber-line-kitchen",
    title: "Timber Line Kitchen",
    location: "Lekki, Lagos",
    category: "Kitchens",
    scope: "Kitchen design",
    year: "2024",
    size: "32 m²",
    summary: "A walnut-slatted canopy that turns the cooking zone into the room's centrepiece.",
    brief: "A compact kitchen needed more storage and a clearer sense of where cooking ends and living begins.",
    approach: "A slatted walnut canopy frames the cooking island and hides lighting and extraction. Floor-to-ceiling tall units swallow appliances and pantry storage.",
    outcome: "Twice the storage in the same footprint, and a kitchen that reads as a piece of furniture.",
    palette: [
      { name: "Walnut", hex: "#7A5236" },
      { name: "Graphite", hex: "#3C3B3A" },
      { name: "Quartz", hex: "#F1EFEA" },
      { name: "Fern", hex: "#5E7A45" },
    ],
    materials: ["Walnut veneer slats", "Graphite laminate", "White quartz", "Black steel shelving", "Engineered oak"],
    images: [
      { src: "/images/projects/timber-kitchen.jpg", alt: "Kitchen with a walnut slatted ceiling canopy, white quartz island and tall timber units", w: 736, h: 920 },
    ],
  },
  {
    slug: "gallery-house",
    title: "Gallery House",
    location: "Magodo GRA, Lagos",
    category: "Whole homes",
    scope: "Whole-home design & build",
    year: "2024",
    size: "320 m²",
    summary: "A long, light-filled ground floor that flows from lounge to dining to kitchen.",
    brief: "A narrow plot gave this family one long ground floor, and they wanted it to feel open without feeling like a corridor.",
    approach: "Stepped ceilings with hidden lighting mark each zone, while one continuous floor ties them together. A floating stone feature wall leads the eye to a small garden at the far end.",
    outcome: "Lounge, dining and kitchen now feel like one generous space with distinct moods.",
    palette: [
      { name: "Porcelain", hex: "#EDE7DD" },
      { name: "Smoke", hex: "#6F6A64" },
      { name: "Bronze", hex: "#9C7A4A" },
      { name: "Marigold", hex: "#D9822B" },
    ],
    materials: ["Polished porcelain", "Split-face stone", "Smoked oak", "Bouclé upholstery", "Bronze pendants"],
    images: [
      { src: "/images/projects/gallery-house.jpg", alt: "Long open-plan ground floor with a lounge, dining table and kitchen under stepped, glowing ceilings", w: 736, h: 1114 },
    ],
  },
  {
    slug: "lattice-bedroom-suite",
    title: "Lattice Bedroom Suite",
    location: "Banana Island, Lagos",
    category: "Bedrooms",
    scope: "Bedroom design",
    year: "2023",
    size: "38 m²",
    summary: "A carved lattice headboard wall and a low platform bed in warm maple.",
    brief: "The owners wanted a principal bedroom that felt like a calm hotel suite, with storage that disappears.",
    approach: "A full-height lattice panel, backlit from behind, becomes the headboard. The bed sits on a maple platform with deep drawers, and sheer curtains soften the daylight.",
    outcome: "A restful room with no visible clutter and a glow that's perfect for winding down.",
    palette: [
      { name: "Maple", hex: "#D8B88B" },
      { name: "Cocoa", hex: "#5A4636" },
      { name: "Cream", hex: "#F3E9DA" },
      { name: "Linen", hex: "#EDE3D3" },
    ],
    materials: ["Carved lattice panel", "Maple veneer", "Sheer voile", "Brushed cotton bedding", "Warm LED backlighting"],
    images: [
      { src: "/images/projects/lattice-bedroom.jpg", alt: "Bedroom with a backlit carved lattice headboard wall, low maple platform bed and sheer curtains", w: 735, h: 490 },
    ],
  },
  {
    slug: "forest-pavilion",
    title: "Forest Pavilion",
    location: "Epe, Lagos",
    category: "Concepts",
    scope: "Concept design",
    year: "2025",
    size: "210 m²",
    summary: "A sunken lounge beneath a glass roof, set into the forest floor.",
    brief: "A concept for a weekend retreat that brings the forest into the living room without losing privacy.",
    approach: "The lounge drops below floor level to create a sheltered pit, while a pitched glass roof frames the treetops. Dark basalt and pale ash keep attention on the view.",
    outcome: "A study in contrast: enclosed and protected at eye level, completely open to the sky above.",
    palette: [
      { name: "Basalt", hex: "#2A2A2A" },
      { name: "Ash timber", hex: "#D9B98C" },
      { name: "Moss", hex: "#5F7A46" },
      { name: "Slate", hex: "#55585A" },
    ],
    materials: ["Structural glazing", "Ash floorboards", "Basalt-look stone", "Charcoal wool upholstery", "Living green roof"],
    images: [
      { src: "/images/projects/forest-pavilion.jpg", alt: "Sunken charcoal lounge under a pitched glass roof looking up into tall forest trees", w: 736, h: 981 },
    ],
  },
];

export const projectBySlug = (slug: string) => projects.find((p) => p.slug === slug);
export const categories: ("All" | Category)[] = ["All", "Living spaces", "Kitchens", "Bedrooms", "Whole homes", "Concepts"];

/* ------------------------------------------------------------------ */
/* Services                                                            */
/* ------------------------------------------------------------------ */

export type ServiceIconName = "plan" | "lamp" | "chair" | "kitchen" | "swatch" | "keys";

export const services: { icon: ServiceIconName; title: string; text: string; includes: string[] }[] = [
  {
    icon: "swatch",
    title: "Full interior design",
    text: "From first idea to final cushion, we design every surface, fitting and finish in your home.",
    includes: ["Concept and mood direction", "3D visuals of every room", "Detailed drawings for contractors", "A complete sourcing list"],
  },
  {
    icon: "plan",
    title: "Space planning",
    text: "We rework layouts so rooms flow, furniture fits and every square metre earns its place.",
    includes: ["Measured survey", "Two layout options", "Furniture placement plan", "Electrical and lighting points"],
  },
  {
    icon: "lamp",
    title: "Lighting design",
    text: "Layered lighting that makes a room work by day and feel beautiful at night.",
    includes: ["Lighting plan for each room", "Fittings selection", "Scene and dimming settings", "Concealed and feature lighting details"],
  },
  {
    icon: "chair",
    title: "Furniture & styling",
    text: "Pieces chosen for comfort, scale and character, then styled so the room feels finished.",
    includes: ["Furniture and decor selection", "Custom pieces where needed", "Art and accessory styling", "Delivery and placement"],
  },
  {
    icon: "kitchen",
    title: "Kitchens & bathrooms",
    text: "Hard-working rooms designed around how you cook, clean and get ready.",
    includes: ["Cabinetry design", "Worktop and tile selection", "Appliance and sanitaryware planning", "Lighting and ventilation"],
  },
  {
    icon: "keys",
    title: "Design & build",
    text: "We manage contractors, procurement and installation, then hand you the keys.",
    includes: ["One point of contact", "Vetted contractors", "Weekly progress updates", "Final snagging and styling"],
  },
];

export const packages = [
  {
    name: "Design consultation",
    for: "You have a room in mind and want expert direction.",
    timeline: "One visit, plan within a week",
    includes: ["Two-hour home visit", "Layout and colour advice", "A written action plan", "Shopping list with links"],
  },
  {
    name: "Full design",
    for: "You want a complete design your own contractor can build.",
    timeline: "Typically 6 to 10 weeks",
    includes: ["Concept and mood boards", "3D visuals", "Construction drawings", "Full sourcing list"],
    featured: true,
  },
  {
    name: "Design & build",
    for: "You want it designed, built and styled, without managing a thing.",
    timeline: "Typically 3 to 6 months",
    includes: ["Everything in Full design", "Project management", "Procurement and installation", "Final styling and reveal"],
  },
];

/* ------------------------------------------------------------------ */
/* Process (a real sequence, so it is numbered)                        */
/* ------------------------------------------------------------------ */

export const process = [
  { title: "Consultation", time: "Week 1", text: "We visit your space, listen to how you live and talk through budget and timing.", detail: "You leave with a clear sense of what's possible and what it will take." },
  { title: "Concept", time: "Weeks 2–3", text: "We present a mood, a palette and a layout, so you can see the direction before details.", detail: "Mood boards, material samples and a first floor plan." },
  { title: "Design development", time: "Weeks 4–8", text: "We turn the concept into 3D visuals, drawings and a complete specification.", detail: "Every finish, fitting and piece of furniture is chosen and costed." },
  { title: "Build & procurement", time: "Months 2–5", text: "We coordinate contractors and order everything, with weekly updates along the way.", detail: "Site visits, quality checks and one point of contact throughout." },
  { title: "Styling & reveal", time: "Final week", text: "We install, style and photograph the finished space, then hand it over.", detail: "Art hung, beds dressed, flowers in the vase. Ready to live in." },
];

/* ------------------------------------------------------------------ */
/* Testimonials (sample content for the demo)                          */
/* ------------------------------------------------------------------ */

export const testimonials = [
  { quote: "They understood how we actually live. The living room is where the whole family ends up every evening now.", name: "Sample client", detail: "Sage & Terracotta Residence" },
  { quote: "The 3D visuals meant there were no surprises. What we approved is exactly what we walked into.", name: "Sample client", detail: "The Emerald Kitchen" },
  { quote: "Weekly updates, no chasing contractors, and they finished a week early. I'd hire them again tomorrow.", name: "Sample client", detail: "Gallery House" },
];

/* ------------------------------------------------------------------ */
/* FAQs                                                                */
/* ------------------------------------------------------------------ */

export const faqs = [
  { q: "Do you take on single rooms, or only whole homes?", a: "Both. Many projects start with one room, often a living room or kitchen, and grow from there. Our design consultation is a good first step for a single space." },
  { q: "How much does a project cost?", a: "Design fees depend on the size and scope, and we agree them in writing before work starts. At your consultation we'll talk through your budget for furniture and building work, so the design is planned to fit it." },
  { q: "Will I see the design before anything is bought or built?", a: "Yes. You'll approve the concept, the 3D visuals and the full specification before a single item is ordered or a wall is touched." },
  { q: "Can you work with my own contractor?", a: "Of course. Our Full design package gives your contractor detailed drawings and a sourcing list. If you'd rather we handle it, Design & build covers everything." },
  { q: "Do you work outside Lagos?", a: "Yes. We regularly work across Nigeria, with remote design options and site visits planned around key milestones." },
];
