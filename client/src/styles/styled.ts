import styled from 'styled-components';
import { Card, Button, TextField } from '@mui/material';

export const StyledCard = styled(Card)`
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: box-shadow 0.2s ease-in-out;
  
  &:hover {
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
  }
`;

export const PrimaryButton = styled(Button)`
  text-transform: none;
  border-radius: 8px;
  font-weight: 600;
  padding: 8px 24px;
`;

export const StyledTextField = styled(TextField)`
  .MuiOutlinedInput-root {
    border-radius: 8px;
  }
`;