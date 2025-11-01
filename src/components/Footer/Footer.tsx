import styled from 'styled-components';

const FooterContainer = styled.footer`
  width: 100%;
  background-color: #FFFFFF;
  padding: 50px 0 0;
  margin-top: 100px;
`;

const FooterContent = styled.div`
  max-width: 1440px;
  margin: 0 auto;
  padding: 0 80px;
  
  @media (max-width: 768px) {
    padding: 0 20px;
  }
`;

const FooterTop = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 60px;
  padding-bottom: 40px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.5);
  
  @media (max-width: 1024px) {
    grid-template-columns: repeat(2, 1fr);
  }
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const FooterColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const ColumnTitle = styled.h3`
  font-family: 'Roboto', sans-serif;
  font-weight: 700;
  font-size: 16px;
  color: #323334;
  text-transform: uppercase;
  margin: 0;
`;

const ColumnLink = styled.a`
  font-family: 'Roboto', sans-serif;
  font-weight: 300;
  font-size: 14px;
  color: #323334;
  text-decoration: none;
  transition: color 0.3s;
  
  &:hover {
    color: #4C8787;
  }
`;

const ColumnText = styled.p`
  font-family: 'Roboto', sans-serif;
  font-weight: 400;
  font-size: 16px;
  color: rgba(255, 255, 255, 0.5);
  line-height: 1.375em;
  margin: 0;
`;

const SocialLinks = styled.div`
  display: flex;
  gap: 20px;
  margin-top: 20px;
  
  svg {
    width: 20px;
    height: 20px;
    cursor: pointer;
    transition: opacity 0.3s;
    
    &:hover {
      opacity: 0.7;
    }
  }
`;

const FooterBottom = styled.div`
  background-color: #222222;
  padding: 20px 0;
  text-align: center;
`;

const Copyright = styled.p`
  font-family: 'Roboto', sans-serif;
  font-weight: 300;
  font-size: 12px;
  color: #FFFFFF;
  margin: 0;
`;

const Footer = () => {
  return (
    <FooterContainer>
      <FooterContent>
        <FooterTop>
          <FooterColumn>
            <ColumnTitle>BRAND NAME</ColumnTitle>
            <ColumnText>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.
            </ColumnText>
            <ColumnText>121 king street, Melbourne 3000</ColumnText>
            <ColumnText>+61 3 8376 6284</ColumnText>
            <ColumnText>contact@brandemail.com</ColumnText>
            <SocialLinks>
              <svg viewBox="0 0 20 20" fill="currentColor">
                <path d="M10 0C4.477 0 0 4.477 0 10c0 5.523 4.477 10 10 10s10-4.477 10-10C20 4.477 15.523 0 10 0zm1 15h-2v-6h2v6zm0-8h-2V5h2v2z"/>
              </svg>
              <svg viewBox="0 0 20 20" fill="currentColor">
                <path d="M10 0C4.477 0 0 4.477 0 10c0 5.523 4.477 10 10 10s10-4.477 10-10C20 4.477 15.523 0 10 0zm3 7h-1.5c-.275 0-.5.225-.5.5v1H13v1.5h-1.5V13c0 .275-.225.5-.5.5H9v-1.5H7.5V11h1.5V9.5C9 8.675 9.675 8 10.5 8H13v1z"/>
              </svg>
              <svg viewBox="0 0 20 20" fill="currentColor">
                <path d="M10 0C4.477 0 0 4.477 0 10c0 5.523 4.477 10 10 10s10-4.477 10-10C20 4.477 15.523 0 10 0zm5 7c0 .552-.448 1-1 1h-6c-.552 0-1-.448-1-1s.448-1 1-1h6c.552 0 1 .448 1 1zm0 3c0 .552-.448 1-1 1H9c-.552 0-1-.448-1-1s.448-1 1-1h5c.552 0 1 .448 1 1zm0 3c0 .552-.448 1-1 1H9c-.552 0-1-.448-1-1s.448-1 1-1h5c.552 0 1 .448 1 1z"/>
              </svg>
            </SocialLinks>
          </FooterColumn>
          
          <FooterColumn>
            <ColumnTitle>SHOPPING</ColumnTitle>
            <ColumnLink href="#">Your cart</ColumnLink>
            <ColumnLink href="#">Your orders</ColumnLink>
            <ColumnLink href="#">Compared items</ColumnLink>
            <ColumnLink href="#">Wishlist items</ColumnLink>
            <ColumnLink href="#">Shipping detail</ColumnLink>
          </FooterColumn>
          
          <FooterColumn>
            <ColumnTitle>MORE LINK</ColumnTitle>
            <ColumnLink href="#">Blog</ColumnLink>
            <ColumnLink href="#">Gift Center</ColumnLink>
            <ColumnLink href="#">Buying Guides</ColumnLink>
            <ColumnLink href="#">New Arrivals</ColumnLink>
            <ColumnLink href="#">Clearance</ColumnLink>
          </FooterColumn>
          
          <FooterColumn>
            <ColumnTitle>FROM THE BLOG</ColumnTitle>
            <ColumnText>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            </ColumnText>
            <ColumnText style={{ opacity: 0.5, fontSize: '14px' }}>
              26 May • 3 comments
            </ColumnText>
          </FooterColumn>
        </FooterTop>
      </FooterContent>
      
      <FooterBottom>
        <Copyright>Brand Registered Name © – All rights reserved</Copyright>
      </FooterBottom>
    </FooterContainer>
  );
};

export default Footer;

