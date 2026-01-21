export class ProductAdapter {
    static toDomain(raw) {
        return {
            // Fixes the stable key issue permanently
            id: raw.id || `${raw.title}-${Math.random().toString(36).substr(2, 9)}`,
            title: raw.title,
            image: raw.img,
            category: raw.category,
            color: raw.color,
            company: raw.company,
            currentPrice: parseFloat(raw.newPrice),
            previousPrice: raw.prevPrice ? parseFloat(raw.prevPrice) : null,
            rating: raw.stars,
            reviewCount: raw.reviews
        };
    }
}