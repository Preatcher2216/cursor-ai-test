import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { Product } from '../../types';
import Button from '../Button/Button';

interface ProductCardProps {
  product: Product;
}

const Card = styled.div`
  background-color: transparent;
  cursor: pointer;
  transition: transform 0.3s;
  
  &:hover {
    transform: translateY(-5px);
  }
`;

const ImageContainer = styled.div`
  width: 100%;
  height: 365px;
  background-color: #C4C4C4;
  overflow: hidden;
  margin-bottom: 10px;
  
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

const ProductInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const ProductName = styled.h3`
  font-family: 'Roboto', sans-serif;
  font-weight: 700;
  font-size: 18px;
  color: #323334;
  text-transform: capitalize;
  margin: 0;
`;

const ProductPrice = styled.p`
  font-family: 'Roboto', sans-serif;
  font-weight: 700;
  font-size: 24px;
  color: #323334;
  margin: 0;
`;

const Rating = styled.div`
  display: flex;
  gap: 5px;
  margin-top: 10px;
`;

const Star = styled.span<{ filled: boolean }>`
  color: ${props => props.filled ? '#F9D370' : 'rgba(0, 0, 0, 0.2)'};
  font-size: 16px;
`;

const ProductCard = ({ product }: ProductCardProps) => {
  const renderStars = () => {
    const stars = [];
    const rating = 4; // Mock rating
    for (let i = 0; i < 5; i++) {
      stars.push(
        <Star key={i} filled={i < rating}>
          ★
        </Star>
      );
    }
    return stars;
  };

  return (
    <Link to={`/product/${product.id}`} style={{ textDecoration: 'none' }}>
      <Card>
        <ImageContainer>
          <img src={product.image} alt={product.name} />
        </ImageContainer>
        <ProductInfo>
          <ProductName>{product.name}</ProductName>
          <ProductPrice>${product.price}</ProductPrice>
          <Rating>{renderStars()}</Rating>
        </ProductInfo>
      </Card>
    </Link>
  );
};

export default ProductCard;

