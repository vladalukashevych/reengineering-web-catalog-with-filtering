import { useDispatch, useSelector } from "react-redux";
import { setQuery, setSelectedCategory } from "../toolkitRedux/productsSlice";
import { filterEngine } from "../strategies/FilterContext";
import products from "../db/data";

/**
 * This hook provides a simplified interface to the complex catalog logic.
 **/

export const useProductsCatalog = () => {
    const dispatch = useDispatch();
    const { selectedCategory, query } = useSelector((state) => state.products);

    const filteredProducts = filterEngine.applyFilters(products, { query, selectedCategory });

    const handleSearch = (event) => {
        dispatch(setQuery(event.target.value));
    };

    const handleFilterChange = (event) => {
        const { name, value } = event.target;
        dispatch(setSelectedCategory({ ...selectedCategory, [name]: value }));
    };

    const handleRecommendedClick = (event) => {
        const { name, value, parentNode } = event.target;

        dispatch(setSelectedCategory({ ...selectedCategory, [name]: value }));

        const btns = parentNode.childNodes;
        btns.forEach((el) => el.classList.remove('recommended-selected'));
        event.target.classList.add('recommended-selected');
    };

    return {
        query,
        filteredProducts,
        handleSearch,
        handleFilterChange,
        handleRecommendedClick
    };
};