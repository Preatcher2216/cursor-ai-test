import { useParams, Link } from 'react-router-dom';
import { useState } from 'react';
import styled from 'styled-components';
import Header from '../components/Header/Header';
import Footer from '../components/Footer/Footer';
import Button from '../components/Button/Button';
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
  margin-bottom: 40px;
`;

const ProductSection = styled.section`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 60px;
  margin-bottom: 100px;
  
  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
  }
`;

const ProductImages = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const MainImage = styled.div`
  width: 100%;
  height: 572px;
  background-color: #C4C4C4;
  overflow: hidden;
  
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

const ProductInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 30px;
`;

const ProductTitle = styled.h1`
  font-family: 'Roboto', sans-serif;
  font-weight: 500;
  font-size: 28px;
  color: #323334;
  margin: 0;
`;

const ProductPrice = styled.div`
  font-family: 'Roboto', sans-serif;
  font-weight: 500;
  font-size: 24px;
  color: #323334;
`;

const ColorSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 15px;
`;

const ColorLabel = styled.p`
  font-family: 'Roboto', sans-serif;
  font-weight: 300;
  font-size: 18px;
  color: #000000;
  margin: 0;
`;

const SizeSelect = styled.select`
  width: 100%;
  height: 54px;
  padding: 0 20px;
  border: 1px solid #323334;
  background-color: transparent;
  font-family: 'Roboto', sans-serif;
  font-weight: 700;
  font-size: 16px;
  color: #323334;
  text-transform: uppercase;
  cursor: pointer;
  
  &:focus {
    outline: none;
    border-color: #4C8787;
  }
`;

const ButtonGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const Description = styled.div`
  margin-top: 60px;
  
  h3 {
    font-family: 'Roboto', sans-serif;
    font-weight: 500;
    font-size: 18px;
    color: #000000;
    margin-bottom: 20px;
  }
  
  p {
    font-family: 'Roboto', sans-serif;
    font-weight: 500;
    font-size: 18px;
    color: #000000;
    line-height: 1.5;
  }
`;

const RelatedSection = styled.section`
  margin-top: 100px;
`;

const SectionTitle = styled.h2`
  font-family: 'Roboto', sans-serif;
  font-weight: 500;
  font-size: 24px;
  color: #323334;
  margin-bottom: 40px;
`;

const ProductsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 30px;
  
  @media (max-width: 1200px) {
    grid-template-columns: repeat(3, 1fr);
  }
  
  @media (max-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }
  
  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
`;

const ProductDetailsPage = () => {
  const { id } = useParams<{ id: string }>();
  const [selectedSize, setSelectedSize] = useState('Twin');
  
  const product = products.find(p => p.id === id);
  const relatedProducts = products.filter(p => p.category === product?.category && p.id !== id).slice(0, 4);

  if (!product) {
    return (
      <PageContainer>
        <Header />
        <MainContent>
          <h1>Product not found</h1>
        </MainContent>
        <Footer />
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <Header />
      <MainContent>
        <Breadcrumb>
          HOMEPAGE / BRAND / H&M HOME / BEDROOM / duvet cover sets
        </Breadcrumb>

        <ProductSection>
          <ProductImages>
            <MainImage>
              <img src={product.image} alt={product.name} />
            </MainImage>
          </ProductImages>

          <ProductInfo>
            <ProductTitle>{product.name}</ProductTitle>
            <ProductPrice>${product.price}</ProductPrice>
            
            <ColorSection>
              <ColorLabel>{product.color}</ColorLabel>
            </ColorSection>

            <SizeSelect value={selectedSize} onChange={(e) => setSelectedSize(e.target.value)}>
              <option value="Twin">select size</option>
              <option value="Twin">Twin</option>
              <option value="Full">Full</option>
              <option value="Queen">Queen</option>
              <option value="King">King</option>
            </SizeSelect>

            <ButtonGroup>
              <Button>Add to Cart</Button>
            </ButtonGroup>

            <Description>
              <h3>Details</h3>
              <p>
                {product.description || `Premium quality ${product.name} designed for comfort and style. 
                Made from high-quality materials with attention to detail.`}
              </p>
              {product.artNo && (
                <p>Art. No. — {product.artNo}</p>
              )}
            </Description>
          </ProductInfo>
        </ProductSection>

        <RelatedSection>
          <SectionTitle>Also You May Like</SectionTitle>
          <ProductsGrid>
            {relatedProducts.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </ProductsGrid>
        </RelatedSection>
      </MainContent>
      <Footer />
    </PageContainer>
  );
};

export default ProductDetailsPage;

