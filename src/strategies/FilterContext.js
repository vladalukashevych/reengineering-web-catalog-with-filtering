import { SearchQueryStrategy, CategoryFilterStrategy } from './FilterStrategies';

export class FilterContext {
    constructor() {
        this.strategies = [
            new SearchQueryStrategy(),
            new CategoryFilterStrategy()
        ];
    }

    /**
     * Applies all registered strategies to the dataset.
     */
    applyFilters(data, { query, selectedCategory }) {
        let result = data;

        // Pass data through each strategy (Chain of Responsibility concept)
        result = this.strategies[0].execute(result, query);
        result = this.strategies[1].execute(result, selectedCategory);

        return result;
    }
}

// Export as a singleton
export const filterEngine = new FilterContext();