// Products module - data di-embed langsung, tidak perlu fetch
const PRODUCTS_DATA = [
  {
    "id": 1,
    "name": "Sepatu Sneakers Pria",
    "price": 350000,
    "description": "Sepatu sneakers pria berkualitas tinggi dengan bahan canvas premium. Nyaman dipakai sehari-hari, cocok untuk casual maupun olahraga ringan. Tersedia dalam berbagai ukuran.",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop",
    "category": "Sepatu",
    "rating": 4.5,
    "stock": 50
  },
  {
    "id": 2,
    "name": "Kaos Polos Oversize",
    "price": 120000,
    "description": "Kaos polos oversize bahan cotton combed 30s. Adem, nyaman, dan stylish. Cocok untuk berbagai kesempatan. Tersedia dalam banyak pilihan warna.",
    "image": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop",
    "category": "Pakaian",
    "rating": 4.2,
    "stock": 100
  },
  {
    "id": 3,
    "name": "Tas Ransel Laptop",
    "price": 280000,
    "description": "Tas ransel multifungsi dengan kompartemen laptop 15 inch. Bahan waterproof, banyak kantong, dan desain ergonomis. Ideal untuk pelajar dan pekerja.",
    "image": "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop",
    "category": "Tas",
    "rating": 4.7,
    "stock": 30
  },
  {
    "id": 4,
    "name": "Jam Tangan Digital",
    "price": 450000,
    "description": "Jam tangan digital sporty dengan fitur stopwatch, alarm, dan tahan air hingga 50 meter. Desain modern cocok untuk aktivitas outdoor.",
    "image": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop",
    "category": "Aksesoris",
    "rating": 4.3,
    "stock": 25
  },
  {
    "id": 5,
    "name": "Headphone Wireless",
    "price": 650000,
    "description": "Headphone wireless Bluetooth 5.0 dengan noise cancelling. Baterai tahan hingga 30 jam, suara jernih dan bass yang kuat. Cocok untuk musik dan gaming.",
    "image": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
    "category": "Elektronik",
    "rating": 4.6,
    "stock": 20
  },
  {
    "id": 6,
    "name": "Celana Jogger Pria",
    "price": 175000,
    "description": "Celana jogger pria bahan fleece tebal dan lembut. Cocok untuk santai di rumah maupun olahraga. Dilengkapi kantong samping dan belakang.",
    "image": "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=400&h=400&fit=crop",
    "category": "Pakaian",
    "rating": 4.1,
    "stock": 60
  },
  {
    "id": 7,
    "name": "Kacamata Sunglasses",
    "price": 220000,
    "description": "Kacamata hitam UV400 protection dengan frame metal premium. Desain klasik yang timeless, cocok untuk pria dan wanita. Dilengkapi case pelindung.",
    "image": "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=400&fit=crop",
    "category": "Aksesoris",
    "rating": 4.4,
    "stock": 40
  },
  {
    "id": 8,
    "name": "Sepatu Sandal Casual",
    "price": 195000,
    "description": "Sandal casual pria wanita dengan sol karet anti-slip. Ringan, nyaman, dan tahan lama. Cocok untuk penggunaan sehari-hari di dalam maupun luar ruangan.",
    "image": "https://images.unsplash.com/photo-1603487742131-4160ec999306?w=400&h=400&fit=crop",
    "category": "Sepatu",
    "rating": 4.0,
    "stock": 75
  },
  {
    "id": 9,
    "name": "Kemeja Flannel",
    "price": 210000,
    "description": "Kemeja flannel motif kotak-kotak bahan cotton tebal. Hangat dan stylish, cocok untuk cuaca dingin. Tersedia dalam berbagai kombinasi warna menarik.",
    "image": "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=400&h=400&fit=crop",
    "category": "Pakaian",
    "rating": 4.3,
    "stock": 45
  },
  {
    "id": 10,
    "name": "Power Bank 20000mAh",
    "price": 320000,
    "description": "Power bank kapasitas 20000mAh dengan 2 port USB dan 1 port Type-C. Fast charging 18W, dilengkapi LED indicator. Kompatibel dengan semua perangkat.",
    "image": "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=400&h=400&fit=crop",
    "category": "Elektronik",
    "rating": 4.5,
    "stock": 35
  },
  {
    "id": 11,
    "name": "Topi Baseball Cap",
    "price": 95000,
    "description": "Topi baseball cap bahan twill berkualitas dengan bordir logo minimalis. Adjustable strap di belakang, cocok untuk semua ukuran kepala.",
    "image": "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=400&h=400&fit=crop",
    "category": "Aksesoris",
    "rating": 4.2,
    "stock": 80
  },
  {
    "id": 12,
    "name": "Tas Selempang Mini",
    "price": 165000,
    "description": "Tas selempang mini bahan kulit sintetis premium. Muat HP, dompet, dan barang kecil lainnya. Tali adjustable, cocok untuk pria dan wanita.",
    "image": "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&h=400&fit=crop",
    "category": "Tas",
    "rating": 4.4,
    "stock": 55
  }
];

const Products = {
  data: [],

  load() {
    // Tidak pakai fetch — langsung dari data yang sudah di-embed
    this.data = PRODUCTS_DATA;
    return Promise.resolve(this.data);
  },

  getAll() { return this.data; },

  getById(id) { return this.data.find(p => p.id === parseInt(id)); },

  getCategories() {
    return [...new Set(this.data.map(p => p.category))];
  },

  filter({ search = '', category = '', minPrice = 0, maxPrice = Infinity, sort = '' } = {}) {
    let result = [...this.data];

    if (search) {
      const q = search.toLowerCase();
      result = result.filter(p => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
    }
    if (category) {
      result = result.filter(p => p.category === category);
    }
    result = result.filter(p => p.price >= minPrice && p.price <= maxPrice);

    if (sort === 'price-asc') result.sort((a, b) => a.price - b.price);
    else if (sort === 'price-desc') result.sort((a, b) => b.price - a.price);
    else if (sort === 'rating') result.sort((a, b) => b.rating - a.rating);
    else if (sort === 'name') result.sort((a, b) => a.name.localeCompare(b.name));

    return result;
  },

  formatPrice(price) {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(price);
  },

  renderStars(rating) {
    const full = Math.floor(rating);
    const half = rating % 1 >= 0.5;
    let stars = '';
    for (let i = 0; i < 5; i++) {
      if (i < full) stars += '<span class="text-yellow-400">★</span>';
      else if (i === full && half) stars += '<span class="text-yellow-400">½</span>';
      else stars += '<span class="text-gray-300">★</span>';
    }
    return stars;
  },

  renderCard(product, basePath = '') {
    const inWishlist = Storage.getWishlist().some(w => w.id === product.id);
    return `
      <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group cursor-pointer product-card" data-id="${product.id}">
        <div class="relative overflow-hidden">
          <img src="${product.image}" alt="${product.name}" class="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-300" loading="lazy" onerror="this.src='https://via.placeholder.com/400x300?text=No+Image'">
          <span class="absolute top-3 left-3 bg-indigo-600 text-white text-xs font-semibold px-2 py-1 rounded-full">${product.category}</span>
          <button class="wishlist-btn absolute top-3 right-3 bg-white dark:bg-gray-700 rounded-full p-2 shadow hover:scale-110 transition-transform" data-id="${product.id}">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 ${inWishlist ? 'text-red-500 fill-red-500' : 'text-gray-400'}" viewBox="0 0 24 24" stroke="currentColor" fill="${inWishlist ? 'currentColor' : 'none'}">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
            </svg>
          </button>
        </div>
        <div class="p-4">
          <h3 class="font-semibold text-gray-800 dark:text-white text-sm mb-1 line-clamp-2">${product.name}</h3>
          <div class="flex items-center gap-1 mb-2 text-xs">${this.renderStars(product.rating)} <span class="text-gray-500 dark:text-gray-400">(${product.rating})</span></div>
          <p class="text-indigo-600 dark:text-indigo-400 font-bold text-base mb-3">${this.formatPrice(product.price)}</p>
          <button class="add-to-cart-btn w-full bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium py-2 rounded-xl transition-colors" data-id="${product.id}">
            + Keranjang
          </button>
        </div>
      </div>
    `;
  }
};
