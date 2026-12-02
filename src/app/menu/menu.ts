
import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

type Product = {
  name: string;
  category: string;
  description: string;
  price: string;
  image: string;
  veg: boolean;
};
@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './menu.html',
  styleUrl: './menu.css',
})
export class Menu {

// Sri Anna Poorna Business Contact Details
whatsappNumber = '919578894482';
phoneNumber = '+919578894482';

// WhatsApp enquiry message
// WhatsApp enquiry message
orderMessage(productName?: string): string {
  const message = productName
    ? `Hello Sri Anna Poorna! I am interested in ${productName}. Please share its price and availability.`
    : 'Hello Sri Anna Poorna! I would like to enquire about your sweets, snacks and starters. Please share the menu and prices.';

  return `https://wa.me/${this.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

// Call business
callBusiness(): void {
  window.location.href = `tel:${this.phoneNumber}`;
}


 menuOpen = false;
  showTop = false;
  activeFilter = 'All';
  submitted = false;

  // Replace these example contact details before publishing.
  readonly phoneDisplay = '+91 XXXXX XXXXX';
  readonly phoneLink = '';
  
  readonly email = 'hello@sriannapoorna.example';
  readonly address = 'Karaikudi, Tamil Nadu, India';
  readonly mapUrl = '';

  readonly categories = [
    { title: 'Traditional Sweets', subtitle: 'A little sweetness in every celebration.', items: 'Adhirasam · Mysore Pak · Laddu · Jangiri', image: 'https://images.unsplash.com/photo-1605197161470-5d3f4f5f6f5b?auto=format&fit=crop&w=900&q=85', anchor: 'sweets' },
    { title: 'Authentic Snacks', subtitle: 'Crisp, savoury and made for sharing.', items: 'Kara Sev · Murukku · Mixture · Thattai', image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=85', anchor: 'snacks' },
    { title: 'Veg Starters', subtitle: 'Vegetarian favourites with a Chettinad touch.', items: 'Gobi 65 · Paneer Tikka · Mushroom Fry', image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=900&q=85', anchor: 'veg-starters' },
    { title: 'Non-Veg Starters', subtitle: 'Bold, satisfying flavours for every feast.', items: 'Chicken 65 · Mutton Chukka · Fish Fry', image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=900&q=85', anchor: 'nonveg-starters' }
  ];

  readonly products: Product[] = [
    { name: 'Traditional Adhirasam', category: 'Sweets', description: 'A classic festive sweet with a rich, traditional finish.', price: 'Price on enquiry', image: 'https://images.unsplash.com/photo-1605197161470-5d3f4f5f6f5b?auto=format&fit=crop&w=900&q=85', veg: true },
    { name: 'Mysore Pak', category: 'Sweets', description: 'A much-loved sweet for sharing and celebrations.', price: 'Price on enquiry', image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=900&q=85', veg: true },
    { name: 'Crispy Murukku', category: 'Snacks', description: 'A crunchy tea-time favourite with a satisfying bite.', price: 'Price on enquiry', image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=85', veg: true },
    { name: 'Kara Sev', category: 'Snacks', description: 'A savoury snack for those who love a little spice.', price: 'Price on enquiry', image: 'https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&w=900&q=85', veg: true },
    { name: 'Paneer Tikka', category: 'Veg Starters', description: 'A flavourful vegetarian starter for every get-together.', price: 'Price on enquiry', image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=900&q=85', veg: true },
    { name: 'Chicken 65', category: 'Non-Veg Starters', description: 'A crowd-pleasing starter with a fiery South Indian spirit.', price: 'Price on enquiry', image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=900&q=85', veg: false }
  ];

  readonly filters = ['All', 'Sweets', 'Snacks', 'Veg Starters', 'Non-Veg Starters'];
  readonly reasons = [
    { icon: '✦', title: 'Chettinad Inspiration', text: 'Celebrating the food heritage and flavours of Karaikudi.' },
    { icon: '❖', title: 'Made for Sharing', text: 'Delicious choices for family moments, gatherings and celebrations.' },
    { icon: '♧', title: 'A Varied Menu', text: 'Traditional sweets, savoury snacks and tempting starters in one place.' },
    { icon: '♡', title: 'Personal Enquiries', text: 'Connect with us to discuss your selection and order requirements.' }
  ];

  get visibleProducts(): Product[] {
    return this.activeFilter === 'All'
      ? this.products
      : this.products.filter((product) => product.category === this.activeFilter);
  }

  setFilter(filter: string): void {
    this.activeFilter = filter;
  }

  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }

  closeMenu(): void {
    this.menuOpen = false;
  }

 

  submitEnquiry(): void {
    this.submitted = true;
  }

  @HostListener('window:scroll')
  onWindowScroll(): void {
    this.showTop = window.scrollY > 450;
  }

  backToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}


