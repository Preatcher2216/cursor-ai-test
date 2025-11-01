import styled from 'styled-components';

interface ButtonProps {
  variant?: 'primary' | 'secondary';
  children: React.ReactNode;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
}

const StyledButton = styled.button<{ variant: 'primary' | 'secondary' }>`
  padding: 16px 24px;
  border: 1px solid ${props => props.variant === 'primary' ? '#F3F6FF' : '#FFFFFF'};
  border-radius: 0;
  font-family: 'Roboto', sans-serif;
  font-weight: 600;
  font-size: 15px;
  letter-spacing: 0.03em;
  text-transform: uppercase;
  cursor: pointer;
  transition: all 0.3s;
  box-shadow: 0px 4px 4px rgba(0, 0, 0, 0.25);
  
  background-color: ${props => props.variant === 'primary' ? '#4C8787' : '#FFFFFF'};
  color: ${props => props.variant === 'primary' ? '#F3F6FF' : '#323334'};
  
  &:hover {
    background-color: ${props => props.variant === 'primary' ? '#3a6a6a' : '#F3F6FF'};
    transform: translateY(-2px);
    box-shadow: 0px 6px 8px rgba(0, 0, 0, 0.3);
  }
  
  &:active {
    transform: translateY(0);
  }
`;

const Button = ({ variant = 'primary', children, onClick, type = 'button' }: ButtonProps) => {
  return (
    <StyledButton variant={variant} onClick={onClick} type={type}>
      {children}
    </StyledButton>
  );
};

export default Button;

