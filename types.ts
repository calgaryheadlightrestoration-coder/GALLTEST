export interface Package {
  id: string;
  name: string;
  price: string;
  features: string[];
  isPopular?: boolean;
}

export interface ChatAction {
  label: string;
  type: 'book' | 'scroll' | 'open_form' | 'view_about';
  value: string;
}
