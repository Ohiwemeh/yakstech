
import React from 'react';
import { 
  Speaker, 
  Sun, 
  Armchair, 
  Paintbrush
} from 'lucide-react';
import { ServiceType, Service, Project, BlogPost, Product } from './types';

export const COLORS = {
  primary: '#050505', // Pure Black
  secondary: '#FF8C00', // Yakstech Orange
  accent: '#FFFFFF', // Pure White
  light: '#F8FAFC',
  dark: '#010409'
};

export const CONTACT_INFO = {
  nigeria: {
    address: 'Block 2 Redemption Avenue, Beside INEC Office, Opposite Tech. College, Kwamba Suleja, Niger State.',
    phones: ['+234 907 0894 318', '+234 806 7596 248', '+234 805 4932 473']
  },
  abuja: {
    address: 'Suite A5, Sagir Plaza, along Abuja-Kaduna Motorway, Bwari Central, Abuja.',
    phones: ['+234 907 0894 318', '+234 806 7596 248', '+234 805 4932 473']
  },
  website: 'www.yakstechinventions.com',
  email: 'info@yakstechinventions.com',
  socials: {
    facebook: 'https://www.facebook.com/yakstechinventionslimited',
    instagram: 'https://www.instagram.com/yakstech?utm_source=qr&igsh=MXB3anZ5ajNjOWloaA==',
    twitter: 'https://x.com/yakstech23585?t=spJPkCaHxmjr7ghOvsjizg&s=08'
  }
};

export const SERVICES_DATA: Service[] = [
  {
    id: '1',
    type: ServiceType.SOUND,
    title: 'Sound Systems Solutions',
    description: 'Bespoke high-fidelity audio installations for residential, commercial, and professional event spaces.',
    icon: 'Speaker',
    imageUrl: 'https://static.vecteezy.com/system/resources/thumbnails/034/088/519/small/background-with-vibrant-disco-speakers-setting-the-party-atmosphere-ai-generated-photo.jpg'
  },
  {
    id: '2',
    type: ServiceType.SOLAR,
    title: 'Solar Energy Solutions',
    description: 'Tier-1 solar panel installations and smart energy storage systems for sustainable power independence.',
    icon: 'Sun',
    imageUrl: 'https://media.istockphoto.com/id/1414619118/photo/close-up-solar-panel-being-unloaded-on-roof.jpg?s=612x612&w=0&k=20&c=RSNbzZMUgdAtIT_mkAS6pszXQudNCbBP249-r0Zqh6Q='
  },
  {
    id: '3',
    type: ServiceType.FURNITURE,
    title: 'Modern Furniture Sales',
    description: 'Executive office solutions including LED-integrated desks and ergonomic luxury suites imported for elite professionals.',
    icon: 'Armchair',
    imageUrl: 'https://i.pinimg.com/originals/cd/b7/88/cdb788bb1deae546c69d085f80ba9c03.jpg'
  },
  {
    id: '4',
    type: ServiceType.INTERIOR,
    title: 'Interior Decoration',
    description: 'Transformative interior design blending technical precision with high-end luxury aesthetics.',
    icon: 'Paintbrush',
    imageUrl: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=800'
  }
];

export const PROJECTS_DATA: Project[] = [
  {
    id: 'furn-1',
    title: 'The X-Lume Executive Desk',
    category: ServiceType.FURNITURE,
    description: 'Premium L-shaped white and wood executive desk with integrated LED ambient lighting and cable management.',
    imageUrl: 'https://images.unsplash.com/photo-1585412727339-54e4bae3bbf9?auto=format&fit=crop&q=80&w=1000',
    year: '2024'
  },
  {
    id: 'furn-2',
    title: 'Slate Professional Suite',
    category: ServiceType.FURNITURE,
    description: 'Full-room office setup featuring slate-grey executive desk with leather inlays and matching library shelving.',
    imageUrl: 'https://i.pinimg.com/originals/e6/8f/3d/e68f3d163123632e5d3553feaabf11d0.jpg',
    year: '2024'
  },
  {
    id: 'furn-3',
    title: 'CEO Minimalist Wood Collection',
    category: ServiceType.FURNITURE,
    description: 'Natural oak-toned minimalist executive desk with high-gloss accents and matching glass-front storage.',
    imageUrl: 'https://images.unsplash.com/photo-1593062096033-9a26b09da705?auto=format&fit=crop&q=80&w=1000',
    year: '2023'
  },
  {
    id: 'lux-off-1',
    title: 'Metropolitan Executive Hub',
    category: ServiceType.FURNITURE,
    description: 'A masterpiece of modern workspace design, blending ergonomic precision with high-gloss luxury finishes for the modern visionary.',
    imageUrl: 'https://images.unsplash.com/photo-1699621106755-4fe40ce95d64',
    year: '2024'
  },
  {
    id: 'lux-off-2',
    title: 'The Zenith Boardroom',
    category: ServiceType.FURNITURE,
    description: 'Redefining corporate elegance with bespoke furniture that commands respect and fosters high-level strategic thinking.',
    imageUrl: 'https://plus.unsplash.com/premium_photo-1661687550812-0bccbefede13?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0',
    year: '2024'
  },
  {
    id: 'lux-off-3',
    title: 'Starlight Private Office',
    category: ServiceType.FURNITURE,
    description: 'An intimate yet powerful workspace environment featuring integrated smart lighting and premium leather-bound surfaces.',
    imageUrl: 'https://images.unsplash.com/photo-1640109341881-1cd3eaf50909?w=500&auto=format&fit=crop&q=60',
    year: '2024'
  },
  {
    id: 'lux-off-4',
    title: 'Global HQ Interior Suite',
    category: ServiceType.INTERIOR,
    description: 'A comprehensive interior transformation for a multi-national headquarters, prioritizing flow, light, and corporate identity.',
    imageUrl: 'https://plus.unsplash.com/premium_photo-1661904025458-e299c8f315ba?fm=jpg&q=60&w=3000&auto=format&fit=crop',
    year: '2024'
  },
  {
    id: 'solar-1',
    title: 'Industrial Solar Grid',
    category: ServiceType.SOLAR,
    description: 'High-capacity photovoltaic installation designed to provide 24/7 power stability for industrial manufacturing plants.',
    imageUrl: 'https://media.gettyimages.com/id/1394419936/photo/skilled-worker-installs-solar-panels.jpg?s=612x612&w=0&k=20&c=awdjvfu4yGlkNZacL4jm1Ghz1tBkikGV_Ch6xLbfF8s=',
    year: '2024'
  },
  {
    id: 'solar-2',
    title: 'Residential Energy Independence',
    category: ServiceType.SOLAR,
    description: 'Smart home solar integration featuring lithium-ion storage for complete grid independence and carbon footprint reduction.',
    imageUrl: 'https://media.gettyimages.com/id/1330011902/photo/two-technicians-install-solar-panels-on-a-residential-building.jpg?s=612x612&w=0&k=20&c=fn16wXKluePXsFmzntp2fU24OUQDnvHMwlxkotAqWgo=',
    year: '2024'
  },
  {
    id: 'solar-3',
    title: 'Municipal Power Initiative',
    category: ServiceType.SOLAR,
    description: 'Large-scale community solar project bringing renewable energy to thousands of homes through advanced grid-tie technology.',
    imageUrl: 'https://media.gettyimages.com/id/2218043062/photo/workers-fit-solar-panels-onto-frames-during-constructions-at-south-africas-first-municipally.jpg?s=612x612&w=0&k=20&c=NXJmXBwJkJPamuYDpXuirBMd7rYcxnDWjafQWVjAQq0=',
    year: '2024'
  },
  {
    id: 'sound-1',
    title: 'Acoustic Arena Setup',
    category: ServiceType.SOUND,
    description: 'Professional-grade line array system installation for large-scale venues, delivering crystal clear audio at every corner.',
    imageUrl: 'https://images.unsplash.com/photo-1590783609742-82564b33e5fd?fm=jpg&q=60&w=3000&auto=format&fit=crop',
    year: '2024'
  },
  {
    id: 'sound-2',
    title: 'Studio Grade Integration',
    category: ServiceType.SOUND,
    description: 'Bespoke sound engineering for high-end recording studios, featuring reference-grade monitoring and acoustic treatment.',
    imageUrl: 'https://plus.unsplash.com/premium_photo-1681400648913-ed4da66955dd?fm=jpg&q=60&w=3000&auto=format&fit=crop',
    year: '2024'
  },
  {
    id: 'sound-3',
    title: 'Commercial Audio Network',
    category: ServiceType.SOUND,
    description: 'Multi-zone distributed audio system for luxury commercial spaces, providing seamless ambient sound control.',
    imageUrl: 'https://images.unsplash.com/photo-1517756548657-b2c24162e63d?w=500&auto=format&fit=crop&q=60',
    year: '2024'
  }
];

export const BLOG_DATA: BlogPost[] = [
  {
    id: 'b1',
    title: 'Sustainable Energy in Nigeria',
    excerpt: 'How solar power is becoming the standard for reliable energy in Kwamba Suleja and beyond.',
    content: 'Long form content here...',
    author: 'Yakstech Team',
    date: 'March 20, 2024',
    imageUrl: 'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&q=80&w=600',
    category: 'Solar'
  },
  {
    id: 'b2',
    title: 'Acoustic Excellence',
    excerpt: 'Choosing the right sound system for professional environments.',
    content: 'Long form content here...',
    author: 'Specialist',
    date: 'March 05, 2024',
    imageUrl: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&q=80&w=600',
    category: 'Sound'
  }
];

export const PRODUCTS_DATA: Product[] = [
  {
    id: 'prod1',
    name: 'X-Lume Executive Desk',
    category: ServiceType.FURNITURE,
    price: 2450,
    description: 'LED-integrated premium executive desk.',
    imageUrl: 'https://images.unsplash.com/photo-1585412727339-54e4bae3bbf9?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'prod2',
    name: 'Slate Pro Workspace',
    category: ServiceType.FURNITURE,
    price: 3100,
    description: 'Modular professional suite with library integration.',
    imageUrl: 'https://images.unsplash.com/photo-1517502884422-41eaead166d4?auto=format&fit=crop&q=80&w=400'
  }
];
