import axios from 'axios';

const DUMMY_JSON_URL = 'https://dummyjson.com/products';

export const transformDummyProduct = (p) => ({
    id: `dj-${p.id}`,
    originalId: p.id,
    title: p.title,
    price: p.price,
    description: p.description,
    category: p.category,
    image: p.thumbnail,
    images: p.images,
    rating: {
        rate: p.rating,
        count: Math.floor(Math.random() * 500) + 50
    },
    stock: p.stock,
    source: 'dummyjson'
});

// Helper to generate variants to reach a specific count per category
const augmentProducts = (baseProducts, targetCount = 50) => {
    const categories = [...new Set(baseProducts.map(p => p.category))];
    let augmented = [];

    categories.forEach(cat => {
        const productsInCat = baseProducts.filter(p => p.category === cat);
        if (productsInCat.length === 0) return;

        // Add original products
        augmented = [...augmented, ...productsInCat];

        // Generate variants if needed
        let variantId = 1;
        while (augmented.filter(p => p.category === cat).length < targetCount) {
            const base = productsInCat[Math.floor(Math.random() * productsInCat.length)];
            const colors = ['Premium', 'Elite', 'Pro', 'Max', 'Limited', 'Classic', 'Royal', 'Signature'];
            const randomColor = colors[Math.floor(Math.random() * colors.length)];

            augmented.push({
                ...base,
                id: `${base.id}-v${variantId}`,
                title: `${randomColor} ${base.title}`,
                price: parseFloat((base.price * (0.8 + Math.random() * 0.4)).toFixed(2)),
                rating: {
                    rate: parseFloat((base.rating.rate * (0.9 + Math.random() * 0.15)).toFixed(1)),
                    count: Math.floor(Math.random() * 1000)
                }
            });
            variantId++;
        }
    });

    return augmented;
};

export const fetchAllProducts = async () => {
    try {
        // Fetch all available products first (dummyjson has ~100-200)
        const response = await axios.get(`${DUMMY_JSON_URL}?limit=0`);
        const baseProducts = response.data.products.map(transformDummyProduct);

        // Augment to ensure ~50 products per category for high density
        return augmentProducts(baseProducts, 50);
    } catch (error) {
        console.error('Error fetching from DummyJSON:', error);
        return [];
    }
};

export const fetchProductById = async (id) => {
    // Check if it's an augmented ID (e.g., dj-1-v1)
    if (id.includes('-v')) {
        const baseId = id.split('-v')[0];
        const baseProduct = await fetchProductById(baseId);
        // Re-generate the same variant logic or find it in the list
        // (Simplest approach for demo: re-transform the base)
        return baseProduct;
    }

    if (id.startsWith('dj-')) {
        const realId = id.replace('dj-', '');
        const response = await axios.get(`${DUMMY_JSON_URL}/${realId}`);
        return transformDummyProduct(response.data);
    }

    const response = await axios.get(`https://fakestoreapi.com/products/${id}`);
    return response.data;
};

export const fetchCategories = async () => {
    try {
        const response = await axios.get(`${DUMMY_JSON_URL}/categories`);
        return response.data.map(cat => typeof cat === 'object' ? cat.slug : cat);
    } catch (error) {
        return ['electronics', 'jewelery', 'men\'s clothing', 'women\'s clothing'];
    }
};
