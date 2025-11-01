import { useState } from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import Header from '../components/Header/Header';
import Footer from '../components/Footer/Footer';
import ProductCard from '../components/ProductCard/ProductCard';
import Button from '../components/Button/Button';
import { products } from '../data/products';

const PageContainer = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
`;

const MainContent = styled.main`
  flex: 1;
`;

const HeroSection = styled.section`
  max-width: 1440px;
  margin: 0 auto;
  padding: 60px 80px;
  display: grid;
  grid-template-columns: 636px 636px;
  gap: 20px;
  
  @media (max-width: 1440px) {
    grid-template-columns: 1fr 1fr;
    padding: 60px 40px;
  }
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    padding: 40px 20px;
  }
`;

const HeroCard = styled.div`
  position: relative;
  width: 100%;
  height: 368px;
  background-color: ${props => props.color || '#FAFAFA'};
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  padding: 40px;
  overflow: hidden;
  
  &:first-child {
    background-color: #EAE9E7;
  }
`;

const HeroImage = styled.img`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0.9;
`;

const HeroContent = styled.div`
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const HeroSubtitle = styled.p`
  font-family: 'Roboto', sans-serif;
  font-weight: 700;
  font-size: 22px;
  color: #323334;
  text-transform: uppercase;
  margin: 0;
`;

const HeroTitle = styled.h1`
  font-family: 'Roboto', sans-serif;
  font-weight: 700;
  font-size: 48px;
  color: #A86A3D;
  text-transform: uppercase;
  line-height: 1.1;
  margin: 0;
  
  @media (max-width: 768px) {
    font-size: 32px;
  }
`;

const Section = styled.section`
  max-width: 1440px;
  margin: 80px auto;
  padding: 0 80px;
  
  @media (max-width: 768px) {
    padding: 0 20px;
    margin: 40px auto;
  }
`;

const SectionTitle = styled.h2`
  font-family: 'Roboto', sans-serif;
  font-weight: 700;
  font-size: 34px;
  color: #323334;
  text-transform: uppercase;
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
    gap: 20px;
  }
  
  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
`;

const NewsletterSection = styled.section`
  max-width: 1440px;
  margin: 100px auto;
  padding: 60px 80px;
  background-image: url('/images/newsletter-bg-759ffe.png');
  background-size: cover;
  background-position: center;
  border-radius: 10px;
  
  @media (max-width: 768px) {
    padding: 40px 20px;
  }
`;

const NewsletterContent = styled.div`
  max-width: 1294px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 30px;
`;

const NewsletterTitle = styled.h2`
  font-family: 'Roboto', sans-serif;
  font-weight: 700;
  font-size: 28px;
  color: #323334;
  text-transform: uppercase;
  margin: 0;
`;

const NewsletterText = styled.p`
  font-family: 'Roboto', sans-serif;
  font-weight: 400;
  font-size: 18px;
  color: #323334;
  text-transform: uppercase;
  margin: 0;
`;

const NewsletterForm = styled.form`
  display: flex;
  gap: 20px;
  align-items: center;
  
  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

const NewsletterInput = styled.input`
  flex: 1;
  height: 50px;
  padding: 0 30px;
  border: 1px solid #050019;
  background-color: transparent;
  font-family: 'Roboto', sans-serif;
  font-weight: 400;
  font-size: 16px;
  color: #0A032A;
  
  &::placeholder {
    color: rgba(10, 3, 42, 0.5);
    text-transform: capitalize;
  }
  
  &:focus {
    outline: none;
    border-color: #4C8787;
  }
`;

const NewsletterButton = styled.button`
  width: 85px;
  height: 50px;
  background-color: #4C8787;
  border: none;
  cursor: pointer;
  transition: background-color 0.3s;
  
  &:hover {
    background-color: #3a6a6a;
  }
  
  svg {
    width: 21px;
    height: 16.5px;
    fill: #F3F6FF;
  }
`;

const HomePage = () => {
  const [email, setEmail] = useState('');

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Newsletter subscription:', email);
    setEmail('');
  };

  const featuredProducts = products.slice(0, 8);
  const topRatedProducts = products.slice(0, 4);

  return (
    <PageContainer>
      <Header />
      <MainContent>
        <HeroSection>
          <HeroCard>
            <HeroImage src="/images/product-1.png" alt="Vintage Chair" />
            <HeroContent>
              <HeroSubtitle>Hot deals this week</HeroSubtitle>
              <HeroTitle>
                Sale 50% Off<br />Modern Furniture
              </HeroTitle>
              <Link to="/category/furniture">
                <Button>View Now</Button>
              </Link>
            </HeroContent>
          </HeroCard>
          
          <HeroCard>
            <HeroContent>
              <HeroSubtitle>Top Rating</HeroSubtitle>
              <HeroTitle>INY Vintage Chair</HeroTitle>
              <Button>View Details</Button>
            </HeroContent>
          </HeroCard>
        </HeroSection>

        <Section>
          <SectionTitle>Top Rating</SectionTitle>
          <ProductsGrid>
            {topRatedProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </ProductsGrid>
        </Section>

        <NewsletterSection>
          <NewsletterContent>
            <NewsletterTitle>Sign up for our newsletter</NewsletterTitle>
            <NewsletterText>Subscribe for the latest deals and promotions</NewsletterText>
            <NewsletterForm onSubmit={handleNewsletterSubmit}>
              <NewsletterInput
                type="email"
                placeholder="Enter your e-mail address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <NewsletterButton type="submit">
                <svg viewBox="0 0 21 16.5" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M0 0L21 8.25L0 16.5L0 0Z" fill="currentColor"/>
                </svg>
              </NewsletterButton>
            </NewsletterForm>
          </NewsletterContent>
        </NewsletterSection>

        <Section>
          <SectionTitle>All Products</SectionTitle>
          <ProductsGrid>
            {featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </ProductsGrid>
        </Section>
      </MainContent>
      <Footer />
    </PageContainer>
  );
};

export default HomePage;

