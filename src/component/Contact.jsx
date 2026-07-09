import React, { useState } from 'react';
import { Box, TextField, Button, Typography, Container, Alert } from '@mui/material';
const Contact = () => {
  const [status, setStatus] = useState(null); 
  const handleSubmit = (event) => {
    event.preventDefault(); 
    setStatus("Mesajınız uğurla göndərildi!");
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 5, mb: 5 }}>
      <Box sx={{ textAlign: 'center', mb: 4 }}>
        <Typography variant="h4" gutterBottom>Bizimlə Əlaqə</Typography>
        <Typography variant="body1" color="text.secondary">
          Sual və təklifləriniz üçün bizə yazın.
        </Typography>
      </Box>
      {status && <Alert severity="success" sx={{ mb: 2 }}>{status}</Alert>}
      <Box 
        component="form" 
        onSubmit={handleSubmit} 
        sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}
      >
        <TextField 
          label="Adınız" 
          variant="outlined" 
          fullWidth 
          required 
          inputProps={{ minLength: 3 }} 
        />
        
        <TextField 
          label="E-poçt ünvanınız" 
          variant="outlined" 
          fullWidth 
          type="email" 
          required 
        />
        
        <TextField 
          label="Mesajınız" 
          variant="outlined" 
          fullWidth 
          multiline 
          rows={4} 
          required 
        />
        
        <Button 
          variant="contained" 
          color="error" 
          size="large"
          type="submit"
          sx={{ mt: 2 }}
        >
          Göndər
        </Button>
      </Box>
    </Container>
  );
};

export default Contact;