import { useParams } from 'react-router-dom';
import { useState } from 'react';
import styled from 'styled-components';
import Header from '../components/Header/Header';
import Footer from '../components/Footer/Footer';
import ProductCard from '../components/ProductCard/ProductCard';
import { products } from '../data/products';

const PageContainer = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
`;

const MainContent = styled.main`
  flex: 1;
  max-width: 1440px;
  margin: 0 auto;
  padding: 60px 80px;
  width: 100%;
  
  @media (max-width: 768px) {
    padding: 40px 20px;
  }
`;

const Breadcrumb = styled.div`
  font-family: 'Roboto', sans-serif;
  font-weight: 400;
  font-size: 18px;
  color: rgba(0, 0, 0, 0.5);
  text-transform: lowercase;
  margin-bottom: 20px;
`;

const CategoryTitle = styled.h1`
  font-family: 'Roboto', sans-serif;
  font-weight: 700;
  font-size: 44px;
  color: #050019;
  text-transform: uppercase;
  margin-bottom: 60px;
`;

const FiltersAndProducts = styled.div`
  display: grid;
  grid-template-columns: 270px 1fr;
  gap: 40px;
  
  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
  }
`;

const FiltersSidebar = styled.aside`
  display: flex;
  flex-direction: column;
  gap: 30px;
`;

const FilterGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 15px;
`;

const FilterTitle = styled.h3`
  font-family: 'Roboto', sans-serif;
  font-weight: 700;
  font-size: 20px;
  color: #323334;
  text-transform: capitalize;
  margin: 0;
`;

const FilterCheckbox = styled.label`
  display: flex;
  align-items: center;
  gap: 10px;
  font-family: 'Roboto', sans-serif;
  font-weight: 400;
  font-size: 16px;
  color: #323334;
  cursor: pointer;
`;

const ProductsSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 40px;
`;

const ProductsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 30px;
  
  @media (max-width: 1200px) {
    grid-template-columns: repeat(2, 1fr);
  }
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const CategoryPage = () => {
  const { category } = useParams<{ category: string }>();
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [selectedPrices, setSelectedPrices] = useState<string[]>([]);

  const filteredProducts = category === 'all' 
    ? products 
    : products.filter(p => p.category.toLowerCase() === category?.toLowerCase());

  const colors = ['White', 'Beige', 'Silver', 'Black', 'Green', 'Blue'];
  const priceRanges = ['0$ – 40$', '40$ – 100$', '100$ – 150$', '150$ – 175$', '175$ – 250$', '250$ – 350$'];

  const toggleColor = (color: string) => {
    setSelectedColors(prev => 
      prev.includes(color) ? prev.filter(c => c !== color) : [...prev, color]
    );
  };

  const togglePrice = (price: string) => {
    setSelectedPrices(prev => 
      prev.includes(price) ? prev.filter(p => p !== price) : [...prev, price]
    );
  };

  return (
    <PageContainer>
      <Header />
      <MainContent>
        <Breadcrumb>HOMEPAGE / BRAND / HOME / {category?.toUpperCase()}</Breadcrumb>
        <CategoryTitle>{category}</CategoryTitle>

        <FiltersAndProducts>
          <FiltersSidebar>
            <FilterGroup>
              <FilterTitle>Color</FilterTitle>
              {colors.map(color => (
                <FilterCheckbox key={color}>
                  <input
                    type="checkbox"
                    checked={selectedColors.includes(color)}
                    onChange={() => toggleColor(color)}
                  />
                  {color}
                </FilterCheckbox>
              ))}
            </FilterGroup>

            <FilterGroup>
              <FilterTitle>Price</FilterTitle>
              {priceRanges.map(range => (
                <FilterCheckbox key={range}>
                  <input
                    type="checkbox"
                    checked={selectedPrices.includes(range)}
                    onChange={() => togglePrice(range)}
                  />
                  {range}
                </FilterCheckbox>
              ))}
            </FilterGroup>
          </FiltersSidebar>

          <ProductsSection>
            <ProductsGrid>
              {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </ProductsGrid>
          </ProductsSection>
        </FiltersAndProducts>
      </MainContent>
      <Footer />
    </PageContainer>
  );
};

export default CategoryPage;

