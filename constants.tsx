import { Service, Project, TeamMember, PricingPlan, BlogPost } from './types';
import { Palette, Monitor, Zap, Layout, Megaphone, Box, Briefcase, Award, Users, Globe } from 'lucide-react';
import React from 'react';

// Using functional components to return icons for display
export const ICONS: Record<string, React.ReactNode> = {
  palette: <Palette className="w-6 h-6" />,
  monitor: <Monitor className="w-6 h-6" />,
  zap: <Zap className="w-6 h-6" />,
  layout: <Layout className="w-6 h-6" />,
  megaphone: <Megaphone className="w-6 h-6" />,
  box: <Box className="w-6 h-6" />,
  briefcase: <Briefcase className="w-6 h-6 text-primary" />,
  award: <Award className="w-6 h-6 text-secondary" />,
  users: <Users className="w-6 h-6 text-pink-500" />,
  globe: <Globe className="w-6 h-6 text-blue-500" />,
};

export const SERVICES: Service[] = [
  {
    id: '1',
    title: 'Branding & Identity',
    description: 'We craft memorable visual identities that resonate with your audience and stand the test of time.',
    icon: 'palette',
    features: ['Logo Design', 'Brand Guidelines', 'Visual Strategy'],
  },
  {
    id: '2',
    title: 'Web Design & Dev',
    description: 'Immersive, high-performance websites built with modern technologies and user-centric design.',
    icon: 'monitor',
    features: ['UX/UI Design', 'Frontend Development', 'CMS Integration'],
  },
  {
    id: '3',
    title: 'Motion & Animation',
    description: 'Bring your story to life with fluid motion graphics and captivating 3D animations.',
    icon: 'zap',
    features: ['2D/3D Animation', 'Motion Graphics', 'Explainer Videos'],
  },
  {
    id: '4',
    title: 'Print Design',
    description: 'Tangible design assets that leave a lasting impression in the physical world.',
    icon: 'layout',
    features: ['Packaging', 'Editorial', 'Marketing Collateral'],
  },
  {
    id: '5',
    title: 'Digital Marketing',
    description: 'Data-driven strategies to grow your reach and convert visitors into loyal customers.',
    icon: 'megaphone',
    features: ['SEO/SEM', 'Social Media', 'Content Strategy'],
  },
  {
    id: '6',
    title: 'Product Design',
    description: 'End-to-end product design from prototyping to final polish for apps and platforms.',
    icon: 'box',
    features: ['Prototyping', 'User Testing', 'Design Systems'],
  },
];

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Nebula Stream',
    category: 'Web',
    imageUrl: 'https://picsum.photos/id/1/800/600',
    client: 'Nebula Corp',
    description: 'A futuristic streaming platform interface.',
    tags: ['React', 'UX/UI', 'Streaming'],
  },
  {
    id: '2',
    title: 'EcoLife Brand',
    category: 'Branding',
    imageUrl: 'https://picsum.photos/id/11/800/600',
    client: 'EcoLife',
    description: 'Sustainable living brand identity refresh.',
    tags: ['Logo', 'Identity', 'Green'],
  },
  {
    id: '3',
    title: 'Vertex 3D',
    category: 'Animation',
    imageUrl: 'https://picsum.photos/id/18/800/600',
    client: 'Vertex',
    description: 'Product visualization for high-end tech.',
    tags: ['3D', 'Blender', 'Motion'],
  },
  {
    id: '4',
    title: 'Urban Wear',
    category: 'Print',
    imageUrl: 'https://picsum.photos/id/22/800/600',
    client: 'Urban Wear',
    description: 'Seasonal lookbook and packaging design.',
    tags: ['Fashion', 'Print', 'Layout'],
  },
  {
    id: '5',
    title: 'CryptoVault',
    category: 'Web',
    imageUrl: 'https://picsum.photos/id/48/800/600',
    client: 'CryptoVault',
    description: 'Secure dashboard for crypto asset management.',
    tags: ['Fintech', 'Dashboard', 'Security'],
  },
  {
    id: '6',
    title: 'Zenith',
    category: 'Marketing',
    imageUrl: 'https://picsum.photos/id/60/800/600',
    client: 'Zenith',
    description: 'Global social media campaign.',
    tags: ['Social', 'Strategy', 'Growth'],
  },
];

export const TEAM: TeamMember[] = [
  {
    id: '1',
    name: 'Elena Vance',
    role: 'Creative Director',
    imageUrl: 'https://picsum.photos/id/64/400/400',
    bio: 'Visionary leader with 15 years of experience shaping global brands.',
  },
  {
    id: '2',
    name: 'Marcus Chen',
    role: 'Lead Developer',
    imageUrl: 'https://picsum.photos/id/91/400/400',
    bio: 'Full-stack wizard obsessed with performance and clean code.',
  },
  {
    id: '3',
    name: 'Sarah Jenkins',
    role: 'Head of Strategy',
    imageUrl: 'https://picsum.photos/id/103/400/400',
    bio: 'Turning complex data into actionable marketing strategies.',
  },
  {
    id: '4',
    name: 'David Oyu',
    role: '3D Artist',
    imageUrl: 'https://picsum.photos/id/177/400/400',
    bio: 'Bringing imagination to reality through high-end 3D rendering.',
  },
];

export const PLANS: PricingPlan[] = [
  {
    name: 'Starter',
    price: '$2,500',
    description: 'Perfect for startups looking to establish a solid foundation.',
    features: ['Logo Design', 'Basic Brand Guidelines', '5-Page Website', 'CMS Integration'],
  },
  {
    name: 'Pro',
    price: '$5,000',
    description: 'For growing businesses ready to scale their visual impact.',
    features: ['Advanced Branding Suite', '10-Page Website', 'Basic SEO', 'Social Media Templates', 'Priority Support'],
    isPopular: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    description: 'Full-service partnership for large-scale organizations.',
    features: ['Complete Design System', 'Custom Web Application', 'Advanced Motion Graphics', 'Marketing Strategy', '24/7 Support'],
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: '1',
    title: 'The Future of Web Design: Glassmorphism & Beyond',
    excerpt: 'Exploring the latest trends in UI design and how they impact user experience.',
    date: 'Oct 12, 2023',
    author: 'Elena Vance',
    imageUrl: 'https://picsum.photos/id/201/600/400',
    category: 'Design',
  },
  {
    id: '2',
    title: 'Optimizing React for Performance',
    excerpt: 'Techniques to ensure your high-fidelity site runs smoothly on all devices.',
    date: 'Nov 05, 2023',
    author: 'Marcus Chen',
    imageUrl: 'https://picsum.photos/id/3/600/400',
    category: 'Development',
  },
  {
    id: '3',
    title: 'Building Trust Through Visual Identity',
    excerpt: 'Why your brand consistency matters more than you think.',
    date: 'Dec 10, 2023',
    author: 'Sarah Jenkins',
    imageUrl: 'https://picsum.photos/id/180/600/400',
    category: 'Branding',
  },
];
