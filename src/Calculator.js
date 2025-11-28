import { useState } from 'react';
import { Box, TextField, Button, Typography, Paper, Container } from '@mui/material';

export default function Calculator() {
  const [display, setDisplay] = useState('');
  const [result, setResult] = useState('');

  const handleButtonClick = (value) => {
    if (value === '=') {
      if (display === '' || display.trim() === '') {
        setResult('Error');
        return;
      }
      
      try {
      
        if (display === '0/0') {
          setResult('NaN');
        } else {
          const calculatedResult = eval(display);
          // Check if result is Infinity
          if (calculatedResult === Infinity) {
            setResult('Infinity');
          } else if (calculatedResult === -Infinity) {
            setResult('-Infinity');
          } else {
            setResult(calculatedResult.toString());
          }
        }
      } catch (error) {
        setResult('Error');
      }
    } else if (value === 'C') {
      setDisplay('');
      setResult('');
    } else {
      setDisplay(display + value);
    }
  };

  const buttons = [
    ['7', '8', '9', '+'],
    ['4', '5', '6', '-'],
    ['1', '2', '3', '*'],
    ['C', '0', '=', '/']
  ];

  return (
    <Container maxWidth="sm">
      <Box
        sx={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Paper elevation={6} sx={{ p: 4, borderRadius: 2, width: '100%', maxWidth: 400 }}>
          <Typography
            variant="h3"
            component="h1"
            gutterBottom
            align="center"
            sx={{ fontWeight: 'bold', mb: 4, color: '#333' }}
          >
            React Calculator
          </Typography>
          
          <input
            type="text"
            value={display}
            readOnly
            style={{
              width: '100%',
              padding: '12px',
              fontSize: '1.25rem',
              textAlign: 'left',
              border: '1px solid #ccc',
              borderRadius: '4px',
              marginBottom: '16px',
              boxSizing: 'border-box',
              fontFamily: 'inherit'
            }}
          />
          
          <div
            style={{
              width: '100%',
              padding: '12px',
              fontSize: '1.25rem',
              textAlign: 'center',
              marginBottom: '24px',
              minHeight: '48px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#666',
              boxSizing: 'border-box'
            }}>
            {result}
          </div>
          
          <Box
            sx={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 1
            }} >
            {buttons.map((row, rowIndex) => (
              row.map((btn, btnIndex) => (
                <button
                  key={`${rowIndex}-${btnIndex}`}
                  onClick={() => handleButtonClick(btn)}
                  style={{
                    fontSize: '1.5rem',
                    fontWeight: 600,
                    padding: '24px',
                    color: '#333',
                    border: '2px solid #9e9e9e',
                    borderRadius: '8px',
                    cursor: 'pointer',
                  }} >
                  {btn}
                </button>
              ))
            ))}
          </Box>
        </Paper>
      </Box>
    </Container>
  );
}