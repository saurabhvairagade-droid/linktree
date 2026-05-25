export interface LinkItem {
  id: string;
  title: string;
  url: string;
  description?: string;
  iconName: string; // From lucide-react
  category: 'work' | 'website' | 'ai voice agent';
  featured?: boolean;
}

export interface UserConfig {
  name: string;
  bio: string;
  avatarUrl?: string;
  links: LinkItem[];
}
