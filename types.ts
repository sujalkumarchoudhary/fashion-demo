
export interface CollectionItem {
  id: string;
  title: string;
  description: string;
  category: 'Executive' | 'Formal' | 'Casual';
  image: string;
}

export interface ProcessStep {
  number: string;
  icon: string;
  title: string;
  description: string;
}
