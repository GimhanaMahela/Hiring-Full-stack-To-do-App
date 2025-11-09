import React from 'react';
import { GlobalStyles as MUIGlobalStyles } from '@mui/material';

const GlobalStyles: React.FC = () => {
  return (
    <MUIGlobalStyles
      styles={{
        '*': {
          boxSizing: 'border-box',
          margin: 0,
          padding: 0,
        },
        html: {
          height: '100%',
        },
        body: {
          height: '100%',
          backgroundColor: '#f5f5f5',
          fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
        },
        '#root': {
          height: '100%',
        },
      }}
    />
  );
};

export { GlobalStyles };