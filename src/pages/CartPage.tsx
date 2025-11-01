import { useState } from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import Header from '../components/Header/Header';
import Footer from '../components/Footer/Footer';
import Button from '../components/Button/Button';
import ProductCard from '../components/ProductCard/ProductCard';
import { products } from '../data/products';
import { CartItem } from '../types';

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

const PageTitle = styled.h1`
  font-family: 'Roboto', sans-serif;
  font-weight: 500;
  font-size: 34px;
  color: #323334;
  text-transform: uppercase;
  margin-bottom: 60px;
`;

const CartLayout = styled.div`
  display: grid;
  grid-template-columns: 1fr 510px;
  gap: 60px;
  
  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
  }
`;

const CartItems = styled.div`
  display: flex;
  flex-direction: column;
  gap: 30px;
`;

const CartItemCard = styled.div`
  display: flex;
  gap: 30px;
  padding: 20px;
  background-color: #FFFFFF;
  border: 1px solid rgba(0, 0, 0, 0.1);
  
  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

const ItemImage = styled.div`
  width: 130px;
  height: 180px;
  background-color: #C4C4C4;
  flex-shrink: 0;
  
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

const ItemDetails = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const ItemName = styled.h3`
  font-family: 'Roboto', sans-serif;
  font-weight: 500;
  font-size: 16px;
  color: #323334;
  margin: 0;
`;

const ItemInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 5px;
`;

const InfoRow = styled.div`
  display: flex;
  gap: 20px;
`;

const InfoLabel = styled.span`
  font-family: 'Roboto', sans-serif;
  font-weight: 500;
  font-size: 14px;
  color: #323334;
`;

const InfoValue = styled.span`
  font-family: 'Roboto', sans-serif;
  font-weight: 500;
  font-size: 14px;
  color: #323334;
`;

const QuantityControls = styled.div`
  display: flex;
  align-items: center;
  gap: 15px;
`;

const QuantityButton = styled.button`
  width: 31px;
  height: 31px;
  border: 1px solid rgba(0, 0, 0, 0.3);
  background-color: transparent;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  color: #323334;
  
  &:hover {
    background-color: #F3F6FF;
  }
`;

const QuantityInput = styled.input`
  width: 40px;
  text-align: center;
  border: none;
  font-family: 'Roboto', sans-serif;
  font-weight: 500;
  font-size: 14px;
  color: #323334;
`;

const ItemPrice = styled.div`
  font-family: 'Roboto', sans-serif;
  font-weight: 500;
  font-size: 18px;
  color: #323334;
`;

const Sidebar = styled.aside`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const SidebarCard = styled.div`
  background-color: rgba(236, 235, 233, 0.7);
  padding: 20px;
`;

const SidebarTitle = styled.h3`
  font-family: 'Roboto', sans-serif;
  font-weight: 300;
  font-size: 18px;
  color: #323334;
  text-transform: uppercase;
  margin-bottom: 20px;
`;

const SummaryRow = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 15px;
  
  &:last-child {
    font-weight: 500;
    font-size: 18px;
    border-top: 1px solid rgba(0, 0, 0, 0.1);
    padding-top: 15px;
  }
`;

const SummaryLabel = styled.span`
  font-family: 'Roboto', sans-serif;
  font-weight: 500;
  font-size: 14px;
  color: #323334;
`;

const SummaryValue = styled.span`
  font-family: 'Roboto', sans-serif;
  font-weight: 500;
  font-size: 14px;
  color: #323334;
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

const CartPage = () => {
  const [cartItems, setCartItems] = useState<CartItem[]>([
    {
      ...products[6],
      quantity: 1
    },
    {
      ...products[7],
      quantity: 4
    }
  ]);

  const updateQuantity = (id: string, delta: number) => {
    setCartItems(items =>
      items.map(item =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + delta) }
          : item
      )
    );
  };

  const removeItem = (id: string) => {
    setCartItems(items => items.filter(item => item.id !== id));
  };

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = 0;
  const total = subtotal + shipping;

  const suggestedProducts = products.slice(0, 4);

  return (
    <PageContainer>
      <Header />
      <MainContent>
        <Breadcrumb>HOMEPAGE / shopping bag</Breadcrumb>
        <PageTitle>Shopping Cart</PageTitle>

        <CartLayout>
          <CartItems>
            {cartItems.map(item => (
              <CartItemCard key={item.id}>
                <ItemImage>
                  <img src={item.image} alt={item.name} />
                </ItemImage>
                <ItemDetails>
                  <ItemName>{item.name}</ItemName>
                  <ItemInfo>
                    <InfoRow>
                      <InfoLabel>Art. No.:</InfoLabel>
                      <InfoValue>{item.artNo}</InfoValue>
                    </InfoRow>
                    <InfoRow>
                      <InfoLabel>Color:</InfoLabel>
                      <InfoValue>{item.color}</InfoValue>
                    </InfoRow>
                    <InfoRow>
                      <InfoLabel>Size:</InfoLabel>
                      <InfoValue>{item.size}</InfoValue>
                    </InfoRow>
                  </ItemInfo>
                  <QuantityControls>
                    <QuantityButton onClick={() => updateQuantity(item.id, -1)}>
                      -
                    </QuantityButton>
                    <QuantityInput type="number" value={item.quantity} readOnly />
                    <QuantityButton onClick={() => updateQuantity(item.id, 1)}>
                      +
                    </QuantityButton>
                  </QuantityControls>
                </ItemDetails>
                <ItemPrice>${(item.price * item.quantity).toFixed(2)}</ItemPrice>
              </CartItemCard>
            ))}
          </CartItems>

          <Sidebar>
            <SidebarCard>
              <SidebarTitle>Add A Discount Code</SidebarTitle>
              <input
                type="text"
                placeholder="Enter code"
                style={{
                  width: '100%',
                  height: '54px',
                  padding: '0 20px',
                  border: '1px solid #050019',
                  marginBottom: '30px'
                }}
              />
            </SidebarCard>

            <SidebarCard>
              <SummaryRow>
                <SummaryLabel>Order value:</SummaryLabel>
                <SummaryValue>${subtotal.toFixed(2)}</SummaryValue>
              </SummaryRow>
              <SummaryRow>
                <SummaryLabel>Shipping:</SummaryLabel>
                <SummaryValue>${shipping.toFixed(2)}</SummaryValue>
              </SummaryRow>
              <SummaryRow>
                <SummaryLabel>Total</SummaryLabel>
                <SummaryValue>${total.toFixed(2)}</SummaryValue>
              </SummaryRow>
              <Button>Continue to checkout</Button>
            </SidebarCard>
          </Sidebar>
        </CartLayout>

        <RelatedSection>
          <SectionTitle>Also You May Buy</SectionTitle>
          <ProductsGrid>
            {suggestedProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </ProductsGrid>
        </RelatedSection>
      </MainContent>
      <Footer />
    </PageContainer>
  );
};

export default CartPage;

