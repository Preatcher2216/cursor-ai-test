import { Link } from 'react-router-dom';
import styled from 'styled-components';
import Search from '../Search/Search';

const HeaderContainer = styled.header`
  width: 100%;
  background-color: #F3F6FF;
  padding: 20px 0;
  border-bottom: 1px solid rgba(5, 0, 25, 0.1);
`;

const HeaderContent = styled.div`
  max-width: 1440px;
  margin: 0 auto;
  padding: 0 80px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 40px;
  
  @media (max-width: 768px) {
    padding: 0 20px;
    flex-direction: column;
    gap: 20px;
  }
`;

const Logo = styled(Link)`
  font-family: 'Roboto', sans-serif;
  font-weight: 700;
  font-size: 28px;
  color: #323334;
  text-decoration: none;
  text-transform: uppercase;
  display: flex;
  align-items: center;
  gap: 10px;
  
  img {
    width: 50px;
    height: 50px;
    border-radius: 50%;
  }
`;

const Nav = styled.nav`
  display: flex;
  gap: 40px;
  align-items: center;
  
  @media (max-width: 768px) {
    flex-wrap: wrap;
    justify-content: center;
    gap: 20px;
  }
`;

const NavLink = styled(Link)`
  font-family: 'Roboto', sans-serif;
  font-weight: 700;
  font-size: 16px;
  color: #323334;
  text-decoration: none;
  text-transform: uppercase;
  transition: color 0.3s;
  
  &:hover {
    color: #4C8787;
  }
`;

const Actions = styled.div`
  display: flex;
  align-items: center;
  gap: 20px;
  
  svg {
    width: 34px;
    height: 34px;
    cursor: pointer;
    transition: opacity 0.3s;
    
    &:hover {
      opacity: 0.7;
    }
  }
`;

const Header = () => {
  return (
    <HeaderContainer>
      <HeaderContent>
        <Logo to="/">
          <img src="/images/bedsheet-sets.png" alt="Brand Logo" />
          <span>BRAND NAME</span>
        </Logo>
        
        <Nav>
          <NavLink to="/">HOME</NavLink>
          <NavLink to="/category/all">STORE</NavLink>
          <NavLink to="/category/bedroom">ACCESSORIES</NavLink>
          <NavLink to="/">BRAND</NavLink>
          <NavLink to="/">PAGES</NavLink>
          <NavLink to="/">ABOUT US</NavLink>
          <NavLink to="/">NEWS</NavLink>
          <NavLink to="/">CONTACT US</NavLink>
        </Nav>
        
        <Search />
        
        <Actions>
          <svg viewBox="0 0 34 34" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M9.33 14.36L15.52 14.36" stroke="#050019" strokeWidth="2"/>
            <path d="M22 14.36L22 21.95" stroke="#050019" strokeWidth="2"/>
            <path d="M6 31.88L6 24.29" stroke="#050019" strokeWidth="2"/>
            <path d="M19.76 24.19L19.76 31.78" stroke="#050019" strokeWidth="2"/>
            <rect x="6" y="21.88" width="13.76" height="10" fill="#050019"/>
            <rect x="19.76" y="24.19" width="13.76" height="7.59" fill="#050019"/>
          </svg>
          
          <svg viewBox="0 0 34 34" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="0" y="10.94" width="34" height="3.13" fill="#050019"/>
            <rect x="0" y="21.88" width="34" height="3.13" fill="#050019"/>
            <rect x="0" y="0" width="34" height="3.13" fill="#050019"/>
          </svg>
        </Actions>
      </HeaderContent>
    </HeaderContainer>
  );
};

export default Header;

