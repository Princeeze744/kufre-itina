
export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  link?: string;
}

export interface ClientLogo {
  id: string;
  name: string;
  logo: string;
}
