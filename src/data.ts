import portraitImg from './assets/images/abdullah_portrait_1784181589195.jpg';
import graphicImg from './assets/images/graphic_design_showcase_1784181607293.jpg';
import photoshopImg from './assets/images/photoshop_showcase_1784181624906.jpg';

import { HeadlineOption, Service, Project, ContactInfo } from './types';

export const PERSONAL_DETAILS = {
  name: 'Abdullah Ather',
  role: 'Graphic Designer & Photoshop Expert',
  avatarUrl: portraitImg,
};

export const HEADLINE_OPTIONS: HeadlineOption[] = [
  {
    id: 'precision',
    label: 'Precision & Craft',
    text: 'Raw Concepts. Pixel-Perfect Realities.',
  },
  {
    id: 'vision',
    label: 'Vision & Impact',
    text: 'Where Imagination Meets Flawless Execution.',
  },
];

export const SUB_HEADLINE = {
  first: 'I transform raw concepts into pixel-perfect visual masterpieces.',
  second: 'Every design is meticulously crafted to elevate your brand and leave a lasting digital impact.',
};

export const ABOUT_ME_TEXT = 
  'I am Abdullah Ather, a dedicated Graphic Designer and Photoshop Expert with a passion for high-end digital craftsmanship. Specializing in advanced Photoshop editing and high-impact graphic design, I bring creative visions to life with extreme precision and speed. My focus is on delivering flawless visual solutions that command attention and help premium brands stand out in a crowded market.';

export const SERVICES: Service[] = [
  {
    id: 'graphic-design',
    title: 'Creative Graphic Design',
    description: 'I shape cohesive brand identities, modern promotional layouts, and elegant digital aesthetics. Combining minimalist principles with bold typography, I create high-impact assets that speak directly to your target audience.',
    iconName: 'Palette',
    bulletPoints: [
      'Visual Brand Guidelines & Logo Design',
      'Modern Editorial & Layout Typography',
      'High-Impact Social & Marketing Collaterals',
      'Vector Graphics & Custom Iconography'
    ]
  },
  {
    id: 'photoshop-editing',
    title: 'Premium Photoshop Editing',
    description: 'Specializing in seamless photo manipulations, advanced retouching, and complex digital compositing. I refine lighting, composition, and texture to deliver stunning, flawless imagery that looks absolutely natural yet extraordinary.',
    iconName: 'Sparkles',
    bulletPoints: [
      'Advanced Digital Photo Compositing',
      'High-End Fashion & Portrait Retouching',
      'Color Grading & Atmospheric Matching',
      'E-commerce Product Photo Enhancement'
    ]
  }
];

export const PROJECTS: Project[] = [
  {
    id: 'proj-1',
    title: 'Avant-Garde Brand Identity',
    category: 'graphic',
    imageUrl: graphicImg,
    description: 'A minimalist identity exploration centered on bold grids and deep forest emerald themes, creating an ultra-premium visual impact for a boutique art gallery.',
    tags: ['Branding', 'Typography', 'Logo Design']
  },
  {
    id: 'proj-2',
    title: 'Surreal Bioluminescent Light Bulb',
    category: 'photoshop',
    imageUrl: photoshopImg,
    description: 'An advanced digital manipulation blending a lush forest ecosystem, moss-draped pines, and a realistic waterfall inside a glowing incandescent light bulb.',
    tags: ['Photo Manipulation', 'Digital Compositing', 'Color Grading']
  },
  {
    id: 'proj-3',
    title: 'Premium Packaging Design Mockup',
    category: 'graphic',
    imageUrl: graphicImg,
    description: 'Minimalist container styling utilizing sharp lines, neon accents, and clean modern aesthetic layouts to command consumer focus on product shelves.',
    tags: ['Packaging', 'Layout Design', '3D Visuals']
  },
  {
    id: 'proj-4',
    title: 'Atmospheric Retouching & Composition',
    category: 'photoshop',
    imageUrl: photoshopImg,
    description: 'High-end retouching with dynamic lighting adjustments and custom texture blends, establishing a flawless and deeply captivating cinematic atmosphere.',
    tags: ['Retouching', 'Atmosphere', 'Matte Painting']
  }
];

export const CONTACT_INFO: ContactInfo = {
  email: 'arifather51@gmail.com',
  whatsapp: '03185340873',
  whatsappUrl: 'https://wa.me/923185340873', // Pakistani format for direct link
};
