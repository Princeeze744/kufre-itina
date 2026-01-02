
import React from 'react';
import { Bot, Code2, Zap, Layout, Database, MessageSquare } from 'lucide-react';
import { Service, Project, ClientLogo } from './types';

export const SERVICES: Service[] = [
  {
    id: '1',
    title: 'AI Agent Development',
    description: 'Custom AI agents powered by OpenAI, LangChain & Python to handle customer support or complex data analysis.',
    icon: 'Bot',
    color: 'bg-orange-100 text-orange-600',
  },
  {
    id: '2',
    title: 'Workflow Automation',
    description: 'Connecting your business stack with N8N, Make, and Zapier to eliminate manual data entry.',
    icon: 'Zap',
    color: 'bg-blue-100 text-blue-600',
  },
  {
    id: '3',
    title: 'Python Development',
    description: 'Scalable backend solutions, API integrations, and custom scripts tailored to your business needs.',
    icon: 'Code2',
    color: 'bg-green-100 text-green-600',
  },
  {
    id: '4',
    title: 'No-Code Web Apps',
    description: 'Building functional MVPs and dashboards using Bubble, Airtable, and Softr.',
    icon: 'Layout',
    color: 'bg-purple-100 text-purple-600',
  }
];

export const PROJECTS: Project[] = [
  {
    id: 'p1',
    title: 'Automated CRM Sync',
    category: 'N8N / Hubspot',
    imageUrl: 'https://picsum.photos/800/600?random=1',
  },
  {
    id: 'p2',
    title: 'AI Customer Bot',
    category: 'Python / OpenAI',
    imageUrl: 'https://picsum.photos/800/600?random=2',
  },
  {
    id: 'p3',
    title: 'Business Insights Dashboard',
    category: 'Bubble / Airtable',
    imageUrl: 'https://picsum.photos/800/600?random=3',
  },
  {
    id: 'p4',
    title: 'Lead Gen Automation',
    category: 'Make / LinkedIn',
    imageUrl: 'https://picsum.photos/800/600?random=4',
  }
];

export const CLIENT_LOGOS: ClientLogo[] = [
  { id: 'c1', name: 'Hubspot', logo: 'https://upload.wikimedia.org/wikipedia/commons/3/3f/HubSpot_Logo.svg' },
  { id: 'c2', name: 'Airtable', logo: 'https://upload.wikimedia.org/wikipedia/commons/4/4b/Airtable_Logo.svg' },
  { id: 'c3', name: 'Monday', logo: 'https://upload.wikimedia.org/wikipedia/commons/4/4b/Airtable_Logo.svg' }, // Placeholder
  { id: 'c4', name: 'Zapier', logo: 'https://upload.wikimedia.org/wikipedia/commons/0/03/Zapier_logo.svg' },
];

export const getIcon = (name: string) => {
  switch (name) {
    case 'Bot': return <Bot size={32} />;
    case 'Zap': return <Zap size={32} />;
    case 'Code2': return <Code2 size={32} />;
    case 'Layout': return <Layout size={32} />;
    case 'Database': return <Database size={32} />;
    case 'MessageSquare': return <MessageSquare size={32} />;
    default: return <Bot size={32} />;
  }
};
