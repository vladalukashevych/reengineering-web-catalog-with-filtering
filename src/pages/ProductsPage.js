import { useProductsCatalog } from "../hooks/useProductsCatalog";
import Card from "../components/SmallComponents/Card";
import { withDiscountBadge, withNewArrivalBadge } from "../decorators/ProductDecorators";
import Sidebar from "../components/Sidebar/Sidebar";
import Navigation from "../components/Navigation/Navigation";
import Recommended from "../components/Recommended/Recommended";
import Products from "../components/Products/Products";
import Footer from "../components/Footer/Footer";

const DecoratedCard = withNewArrivalBadge(withDiscountBadge(Card));

function ProductsPage() {
    const {
        query,
        filteredProducts,
        handleSearch,
        handleFilterChange,
        handleRecommendedClick
    } = useProductsCatalog();

    const result = filteredProducts.map((product, index) => (
        <DecoratedCard
            key={`${product.title}-${index}`}
            {...product}
        />
    ));

    return (
        <div className="wrapper-products">
            <Sidebar handleChange={handleFilterChange}/>
            <Navigation query={query} handleInputChange={handleSearch} />
            <Recommended handleClick={handleRecommendedClick}/>
            <Products result={result}/>
            <Footer />
        </div>
    );
}

export default ProductsPage;