export interface HeadlineOption {
  id: string;
  label: string;
  text: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string;
  bulletPoints: string[];
}

export interface Project {
  id: string;
  title: string;
  category: 'graphic' | 'photoshop';
  imageUrl: string;
  description: string;
  tags: string[];
}

export interface ContactInfo {
  email: string;
  whatsapp: string;
  whatsappUrl: string;
}
