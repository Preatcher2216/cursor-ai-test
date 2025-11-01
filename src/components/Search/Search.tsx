import { useState } from 'react';
import styled from 'styled-components';

const SearchContainer = styled.div`
  position: relative;
  max-width: 716px;
  width: 100%;
  height: 63px;
  
  @media (max-width: 768px) {
    max-width: 100%;
  }
`;

const SearchInput = styled.input`
  width: 100%;
  height: 54px;
  padding: 0 55px 0 30px;
  border: 2px solid #050019;
  border-radius: 25px;
  font-family: 'Roboto', sans-serif;
  font-weight: 600;
  font-size: 20px;
  color: #0A032A;
  background-color: transparent;
  
  &::placeholder {
    color: rgba(10, 3, 42, 0.5);
  }
  
  &:focus {
    outline: none;
    border-color: #4C8787;
  }
`;

const SearchButton = styled.button`
  position: absolute;
  right: 0;
  top: 0;
  width: 146px;
  height: 63px;
  background-color: #4C8787;
  border: none;
  border-radius: 0 25px 25px 0;
  font-family: 'Roboto', sans-serif;
  font-weight: 600;
  font-size: 20px;
  color: #F3F6FF;
  cursor: pointer;
  transition: background-color 0.3s;
  box-shadow: 0px 4px 4px rgba(0, 0, 0, 0.25);
  
  &:hover {
    background-color: #3a6a6a;
  }
`;

const Search = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = () => {
    console.log('Searching for:', searchQuery);
  };

  return (
    <SearchContainer>
      <SearchInput
        type="text"
        placeholder="Search"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
      />
      <SearchButton onClick={handleSearch}>Search</SearchButton>
    </SearchContainer>
  );
};

export default Search;

