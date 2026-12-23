export type ServiceCategory = '3d-object' | 'video' | 'image';

export type StudioSlide = 'hub' | 'work' | 'briefs';

export interface ServiceOption {
  id: ServiceCategory;
  titleTop: string;
  titleBottom: string;
  fullTitle: string;
  promptPlaceholder: string;
  suggestedBrief: string;
  turnaround: string;
  deliverableSummary: string;
  cardClass: string;
}

export interface StudioTemplate {
  id: string;
  title: string;
  category: ServiceCategory;
  categoryLabel: string;
  format: string;
  turnaround: string;
  description: string;
  briefText: string;
  accentGradient: string;
}

export interface BriefAttachment {
  id: string;
  name: string;
  kind: 'image' | 'file' | 'voice';
  sizeLabel: string;
  previewUrl?: string;
}

export interface StudioBrief {
  id: string;
  title: string;
  category: ServiceCategory;
  categoryLabel: string;
  message: string;
  attachments: BriefAttachment[];
  status: 'In Review' | 'In Production' | 'Delivered';
  createdAt: string;
  turnaround: string;
}

export const SERVICE_OPTIONS: ServiceOption[] = [
  {
    id: '3d-object',
    titleTop: 'Create',
    titleBottom: '3D Object',
    fullTitle: '3D Object & Product Render',
    promptPlaceholder: 'Describe the 3D object, material, and lighting mood...',
    suggestedBrief:
      'Design a tactile matte-ceramic speaker with brushed aluminum dials, soft skylight studio shadows, and a transparent PNG turntable set.',
    turnaround: '2–3 days',
    deliverableSummary: 'GLB, USDZ & 4K stills',
    cardClass: 'card-3d-object',
  },
  {
    id: 'video',
    titleTop: 'Create',
    titleBottom: 'Video',
    fullTitle: 'Motion Film & Reel',
    promptPlaceholder: 'Share the story beat, duration, and pacing for your film...',
    suggestedBrief:
      'Produce a 15-second product launch teaser in 9:16 and 16:9 with fluid camera sweeps, crisp sound design, and bold title cards.',
    turnaround: '3–5 days',
    deliverableSummary: '4K ProRes & social cuts',
    cardClass: 'card-video',
  },
  {
    id: 'image',
    titleTop: 'Create',
    titleBottom: 'Image',
    fullTitle: 'Campaign & Editorial Imagery',
    promptPlaceholder: 'Describe the scene, subject styling, and color palette...',
    suggestedBrief:
      'Art-direct a serene sunlit skincare campaign shot against warm limestone arches with soft natural shadow play and editorial grain.',
    turnaround: '24–48 hrs',
    deliverableSummary: 'High-res layered PSD & JPG',
    cardClass: 'card-image',
  },
];

export const STUDIO_TEMPLATES: StudioTemplate[] = [
  {
    id: 'tpl-glass-drop',
    title: 'Translucent Packaging Study',
    category: '3d-object',
    categoryLabel: '3D Object',
    format: '4K PNG · GLB',
    turnaround: '2 days',
    description:
      'Refractive frosted glass vessel styled on soft cool plaster with controlled caustic highlights.',
    briefText:
      'Create a 3D product render of a frosted glass serum bottle with subtle amber refraction, minimalist cap, and crisp white studio backdrop.',
    accentGradient: 'card-3d-object',
  },
  {
    id: 'tpl-hardware-reveal',
    title: 'Sculptural Hardware Teaser',
    category: 'video',
    categoryLabel: 'Motion Film',
    format: '16:9 · 15s',
    turnaround: '4 days',
    description:
      'Smooth orbital macro shots opening into a full hero reveal with rhythmic acoustic cues.',
    briefText:
      'Produce a 15-second hardware reveal film featuring slow macro dolly pans over anodized edges transitioning to a bright studio hero shot.',
    accentGradient: 'card-video',
  },
  {
    id: 'tpl-editorial-series',
    title: 'Sunlit Lookbook Triptych',
    category: 'image',
    categoryLabel: 'Campaign Imagery',
    format: '300 DPI · Set of 6',
    turnaround: '2 days',
    description:
      'Cohesive portrait and landscape editorial frames balanced for web hero banners and social carousels.',
    briefText:
      'Build a six-frame editorial lookbook featuring warm daylight shadows, minimalist wardrobe tones, and calm architectural backgrounds.',
    accentGradient: 'card-image',
  },
  {
    id: 'tpl-arcade-icons',
    title: 'Playful 3D Brand Icons',
    category: '3d-object',
    categoryLabel: '3D Object',
    format: 'Set of 8 · PNG',
    turnaround: '3 days',
    description:
      'Soft-beveled pastel geometric icons crafted to match a unified key light and camera angle.',
    briefText:
      'Model a cohesive pack of 8 playful 3D UI icons with rounded clay-like bevels, soft sky-blue and coral accents, and transparent backgrounds.',
    accentGradient: 'card-3d-object',
  },
  {
    id: 'tpl-social-loop',
    title: 'Seamless Kinetic Brand Loop',
    category: 'video',
    categoryLabel: 'Motion Film',
    format: '1:1 · 8s Loop',
    turnaround: '2 days',
    description:
      'Crisp looping motion tile designed for landing page headers, launch emails, and presentation openers.',
    briefText:
      'Design a seamless 8-second kinetic loop highlighting our primary brand mark with soft parallax planes and calm easing.',
    accentGradient: 'card-video',
  },
  {
    id: 'tpl-alpine-backdrop',
    title: 'Atmospheric Hero Landscapes',
    category: 'image',
    categoryLabel: 'Campaign Imagery',
    format: '5K Wide · Set of 4',
    turnaround: '24 hrs',
    description:
      'Widescreen tonal scenery calibrated with clean negative space for effortless headline legibility.',
    briefText:
      'Create four serene widescreen landscape backdrops combining cool misty slate tones and warm sunset stone textures with clear copy zones.',
    accentGradient: 'card-image',
  },
];

export const INITIAL_BRIEFS: StudioBrief[] = [
  {
    id: 'brief-101',
    title: 'Autumn Flagship Bottle Render',
    category: '3d-object',
    categoryLabel: '3D Object',
    message:
      'Three-quarter hero angle with soft morning window reflection and matching pale sky gradient backdrop for the homepage banner.',
    attachments: [
      { id: 'att-1', name: 'dieline-v2.pdf', kind: 'file', sizeLabel: '1.4 MB' },
    ],
    status: 'In Production',
    createdAt: 'Today, 09:20',
    turnaround: '2 days',
  },
  {
    id: 'brief-102',
    title: 'Launch Week Reel Cutdowns',
    category: 'video',
    categoryLabel: 'Motion Film',
    message:
      'Deliver 15-second vertical and square motion edits featuring bold kinetic headlines and clean cross-dissolve pacing.',
    attachments: [
      { id: 'att-2', name: 'storyboard-frames.png', kind: 'image', sizeLabel: '3.1 MB' },
    ],
    status: 'In Review',
    createdAt: 'Yesterday, 16:45',
    turnaround: '3 days',
  },
  {
    id: 'brief-103',
    title: 'Editorial Founder Portraits',
    category: 'image',
    categoryLabel: 'Campaign Imagery',
    message:
      'Clean monochrome and soft warm-daylight retouching pass for press kits, keynote decks, and our studio about page.',
    attachments: [],
    status: 'Delivered',
    createdAt: 'Dec 19, 14:10',
    turnaround: '24 hrs',
  },
];
