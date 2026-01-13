export interface Product {
  id: string;
  name: string;
  category: string;
  subcategory?: string;
  price: string;
  image: string;
  specs: {
    processor?: string;
    ram?: string;
    storage?: string;
    display?: string;
    graphics?: string;
    os?: string;
    warranty?: string;
    [key: string]: string | undefined;
  };
  description: string;
  featured?: boolean;
  newArrival?: boolean;
  topSelling?: boolean;
}

export const categories = {
  laptops: {
    name: 'Laptops',
    subcategories: ['Corporate Laptops', 'Business Laptops', 'Consumer Laptops', 'Gaming Laptops']
  },
  pcs: {
    name: 'PCs',
    subcategories: ['Office PCs', 'Business Workstations']
  },
  components: {
    name: 'Components',
    subcategories: ['RAM', 'SSDs & Storage', 'Networking Hardware']
  },
  accessories: {
    name: 'Accessories',
    subcategories: ['Keyboards', 'Mice', 'Monitors', 'Docking Stations']
  }
};

export const products: Product[] = [
  // Corporate Laptops
  {
    id: 'corp-laptop-1',
    name: 'ProBook Enterprise 450 G9',
    category: 'Laptops',
    subcategory: 'Corporate Laptops',
    price: 'Contact for Price',
    image: 'https://wise-tech.com.pk/wp-content/uploads/2024/08/HP-Probook-4460-LS.png',
    specs: {
      processor: 'Intel Core i7-12th Gen',
      ram: '16GB DDR4',
      storage: '512GB NVMe SSD',
      display: '15.6" FHD IPS',
      graphics: 'Intel Iris Xe',
      os: 'Windows 11 Pro',
      warranty: '3 Years On-Site'
    },
    description: 'Enterprise-grade laptop designed for corporate environments with advanced security features and reliable performance.',
    featured: true,
    topSelling: true
  },
  {
    id: 'corp-laptop-2',
    name: 'ThinkPad T14 Gen 3',
    category: 'Laptops',
    subcategory: 'Corporate Laptops',
    price: '$1,299',
    image: 'https://p1-ofp.static.pub//fes/cms/2024/04/01/i5b9963juc0ok6omsp1pqlkv4svss1553510.png',
    specs: {
      processor: 'Intel Core i5-12th Gen',
      ram: '16GB DDR4',
      storage: '256GB SSD',
      display: '14" FHD Touch',
      graphics: 'Integrated Intel UHD',
      os: 'Windows 11 Pro',
      warranty: '3 Years Premium'
    },
    description: 'Legendary ThinkPad reliability meets modern performance for business professionals.',
    topSelling: true
  },
  {
    id: 'corp-laptop-3',
    name: 'Dell Latitude 5530',
    category: 'Laptops',
    subcategory: 'Corporate Laptops',
    price: '$1,499',
    image: 'https://i.dell.com/is/image/DellContent/content/dam/ss2/product-images/page/franchise/latitude/compact-design/fy25/lati-compact-franchise-1920x1440-hero-perf.png',
    specs: {
      processor: 'Intel Core i7-12th Gen',
      ram: '32GB DDR4',
      storage: '1TB SSD',
      display: '15.6" FHD',
      graphics: 'Intel Iris Xe',
      os: 'Windows 11 Pro',
      warranty: '3 Years ProSupport'
    },
    description: 'Premium business laptop with exceptional performance and enterprise-class security.',
    featured: true,
    newArrival: true
  },
  // Business Laptops
  {
    id: 'bus-laptop-1',
    name: 'EliteBook 840 G9',
    category: 'Laptops',
    subcategory: 'Business Laptops',
    price: '$1,199',
    image: 'https://static3.webx.pk/files/35368/Images/hp-elitebook-x360-830-g10-2jpg-35368-2184276-020924115017860.png',
    specs: {
      processor: 'Intel Core i5-12th Gen',
      ram: '16GB DDR5',
      storage: '512GB SSD',
      display: '14" FHD',
      graphics: 'Intel Iris Xe',
      os: 'Windows 11 Pro',
      warranty: '3 Years'
    },
    description: 'Sleek and powerful laptop for modern business professionals on the go.',
    newArrival: true
  },
  {
    id: 'bus-laptop-2',
    name: 'HP ProBook 450 G10',
    category: 'Laptops',
    subcategory: 'Business Laptops',
    price: '$999',
    image: 'https://laptophouse.pk/wp-content/uploads/2024/08/c08956044.png',
    specs: {
      processor: 'Intel Core i5-13th Gen',
      ram: '8GB DDR4',
      storage: '256GB SSD',
      display: '15.6" FHD',
      graphics: 'Intel UHD',
      os: 'Windows 11 Pro',
      warranty: '1 Year'
    },
    description: 'Affordable business laptop with solid performance for everyday tasks.',
    topSelling: true
  },
  // Gaming Laptops
  {
    id: 'gaming-laptop-1',
    name: 'ROG Strix G15',
    category: 'Laptops',
    subcategory: 'Gaming Laptops',
    price: '$1,799',
    image: 'https://dlcdnwebimgs.asus.com/gain/86B66B1B-BE21-4FDB-8BC5-B8B94E1321FE',
    specs: {
      processor: 'AMD Ryzen 9 6900HX',
      ram: '32GB DDR5',
      storage: '1TB NVMe SSD',
      display: '15.6" QHD 165Hz',
      graphics: 'NVIDIA RTX 4070',
      os: 'Windows 11 Home',
      warranty: '2 Years'
    },
    description: 'High-performance gaming laptop for creative professionals and gaming enthusiasts.',
    featured: true
  },
  // Office PCs
  {
    id: 'office-pc-1',
    name: 'OptiPlex 7010 Tower',
    category: 'PCs',
    subcategory: 'Office PCs',
    price: '$899',
    image: 'https://wise-tech.com.pk/wp-content/uploads/2024/03/Dell-Optiplex-7010-Tower-1.png',
    specs: {
      processor: 'Intel Core i5-13th Gen',
      ram: '16GB DDR4',
      storage: '512GB SSD',
      graphics: 'Intel UHD 770',
      os: 'Windows 11 Pro',
      warranty: '3 Years NBD'
    },
    description: 'Reliable desktop PC for office productivity and business applications.',
    topSelling: true
  },
  {
    id: 'office-pc-2',
    name: 'HP ProDesk 600 G9',
    category: 'PCs',
    subcategory: 'Office PCs',
    price: '$749',
    image: 'https://tech.co.za/wp-content/uploads/2024/10/desktop-3-1.jpg',
    specs: {
      processor: 'Intel Core i3-12th Gen',
      ram: '8GB DDR4',
      storage: '256GB SSD',
      graphics: 'Intel UHD 730',
      os: 'Windows 11 Pro',
      warranty: '3 Years'
    },
    description: 'Cost-effective desktop solution for basic office workloads.',
    newArrival: true
  },
  // Components
  {
    id: 'ram-1',
    name: '32GB DDR4 Kit',
    category: 'Components',
    subcategory: 'RAM',
    price: '$129',
    image: 'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6449/6449223_sd.jpg;maxHeight=1920;maxWidth=900?format=webp',
    specs: {
      capacity: '32GB (2x16GB)',
      speed: '3200MHz',
      type: 'DDR4 UDIMM',
      warranty: 'Limited Lifetime'
    },
    description: 'High-quality RAM for desktop upgrades and system builds.',
    topSelling: true
  },
  {
    id: 'ssd-1',
    name: 'Samsung 980 PRO 1TB',
    category: 'Components',
    subcategory: 'SSDs & Storage',
    price: '$179',
    image: 'https://image-us.samsung.com/SamsungUS/home/computing/memory-storage/solid-state-drives/06022025/MZ-V8V1T0BW_001_Front_Black.jpg',
    specs: {
      capacity: '1TB',
      interface: 'PCIe 4.0 NVMe',
      speed: 'Read: 7000 MB/s, Write: 5000 MB/s',
      warranty: '5 Years'
    },
    description: 'Premium NVMe SSD for blazing-fast storage performance.',
    featured: true
  },
  {
    id: 'network-1',
    name: 'TP-Link Business WiFi 6 Router',
    category: 'Components',
    subcategory: 'Networking Hardware',
    price: '$249',
    image: 'https://static3.webx.pk/files/509/Images/tp-link-ax3000-wifi-6-router-archer-ax55-pro---multi-gigabit-509-2153576-300724090205341.png',
    specs: {
      standard: 'WiFi 6 (802.11ax)',
      speed: 'AX3000 (2402 Mbps + 574 Mbps)',
      ports: '4x Gigabit LAN',
      warranty: '3 Years'
    },
    description: 'Enterprise-grade WiFi 6 router for business networks.',
    newArrival: true
  },
  // Accessories
  {
    id: 'keyboard-1',
    name: 'Logitech MX Keys for Business',
    category: 'Accessories',
    subcategory: 'Keyboards',
    price: '$129',
    image: 'https://images.unsplash.com/photo-1599563491866-6a696c913190?w=600',
    specs: {
      type: 'Wireless Keyboard',
      connectivity: 'Bluetooth + USB Receiver',
      battery: 'Rechargeable (10 days)',
      warranty: '1 Year'
    },
    description: 'Premium wireless keyboard designed for business professionals.',
    topSelling: true
  }
];

export const getProductById = (id: string): Product | undefined => {
  return products.find(p => p.id === id);
};

export const getProductsByCategory = (category: string, subcategory?: string): Product[] => {
  return products.filter(p => {
    if (subcategory) {
      return p.category === category && p.subcategory === subcategory;
    }
    return p.category === category;
  });
};

export const getFeaturedProducts = (): Product[] => {
  return products.filter(p => p.featured);
};

export const getNewArrivals = (): Product[] => {
  return products.filter(p => p.newArrival);
};

export const getTopSelling = (): Product[] => {
  return products.filter(p => p.topSelling);
};
