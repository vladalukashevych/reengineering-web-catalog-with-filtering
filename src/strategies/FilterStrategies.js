class FilterStrategy {
    execute(data, criteria) {
        throw new Error("Method 'execute' must be implemented.");
    }
}

// Strategy for text search
export class SearchQueryStrategy extends FilterStrategy {
    execute(data, query) {
        if (!query) return data;
        return data.filter(item =>
            item.title.toLowerCase().includes(query.toLowerCase())
        );
    }
}

// Strategy for category/color/company filters
export class CategoryFilterStrategy extends FilterStrategy {
    execute(data, selected) {
        if (!selected || Object.keys(selected).length === 0) return data;

        let filtered = data;
        for (let key in selected) {
            const value = selected[key];
            if (!value) continue;

            filtered = filtered.filter(item =>
                item.category?.includes(value) ||
                item.color?.includes(value) ||
                item.company?.includes(value) ||
                item.newPrice === value ||
                item.title?.includes(value)
            );
        }
        return filtered;
    }
}