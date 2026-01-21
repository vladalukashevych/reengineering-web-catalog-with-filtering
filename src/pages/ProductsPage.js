import "./style.css";
import Navigation from "../components/Navigation/Navigation";
import Products from "../components/Products/Products";
import Recommended from "../components/Recommended/Recommended";
import Sidebar from "../components/Sidebar/Sidebar";
import Card from "../components/SmallComponents/Card";
import Footer from "../components/Footer/Footer";
import { useProductsCatalog } from "../hooks/useProductsCatalog";

function ProductsPage() {
    const {
        query,
        filteredProducts,
        handleSearch,
        handleFilterChange,
        handleRecommendedClick
    } = useProductsCatalog();

    const result = filteredProducts.map((product, index) => (
        <Card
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