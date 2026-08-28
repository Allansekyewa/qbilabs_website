export type Page = 'home' | 'products' | 'about' | 'careers' | 'contact';

export const navItems: { id: Page; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'products', label: 'Products' },
  { id: 'about', label: 'About' },
  { id: 'careers', label: 'Careers' },
  { id: 'contact', label: 'Contact' },
];
