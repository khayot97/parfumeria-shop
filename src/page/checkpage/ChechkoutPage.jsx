import React, { useContext, useState } from 'react';
import { 
  Container, Grid, Typography, Paper, Box, TextField, 
  Button, Divider, List, ListItem, ListItemText, IconButton,
  Radio, RadioGroup, FormControlLabel, FormControl, FormLabel, Stack
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import { CartContext } from '../../context/CartContext';

const CheckoutPage = () => {
  // Context-dan yangi funksiyalarni olamiz
  const { 
    cart, 
    totalPrice, 
    removeFromCart, 
    increaseQuantity, 
    decreaseQuantity, 
    clearCart 
  } = useContext(CartContext);

  const [paymentMethod, setPaymentMethod] = useState('cash');

  const handleSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    
    // Telegram sozlamalari (O'zingiznikini qo'ying)
    const BOT_TOKEN = "7544332211:AAHh_EXAMPLE_TOKEN"; 
    const CHAT_ID = "123456789"; 

    const name = formData.get('name');
    const phone = formData.get('phone');
    const address = formData.get('address');

    const productList = cart.map(item => 
      `📦 ${item.title}\n   ${item.quantity} dona x $${item.price} = $${(item.quantity * item.price).toFixed(2)}`
    ).join('\n\n');

    const message = `🚀 *YANGI BUYURTMA!*\n\n` +
                    `👤 *Mijoz:* ${name}\n` +
                    `📞 *Tel:* ${phone}\n` +
                    `📍 *Manzil:* ${address}\n` +
                    `💳 *To'lov:* ${paymentMethod.toUpperCase()}\n\n` +
                    `🛒 *Mahsulotlar:*\n${productList}\n\n` +
                    `💰 *Jami: $${totalPrice.toFixed(2)}*`;

    try {
      const response = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: CHAT_ID, text: message, parse_mode: 'Markdown' })
      });

      if (response.ok) {
        alert("Buyurtma yuborildi!");
        clearCart(); // Buyurtma muvaffaqiyatli bo'lsa savatni tozalaymiz
      }
    } catch (error) {
      alert("Xatolik yuz berdi!");
    }
  };

  if (cart.length === 0) {
    return (
      <Container sx={{ py: 10, textAlign: 'center' }}>
        <Typography variant="h5">Savatchangiz bo'sh.</Typography>
        <Button variant="contained" href="/menucard" sx={{ mt: 3 }}>Xaridga qaytish</Button>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 5 }}>
      <Grid container spacing={4}>
        {/* BUYURTMA FORMASI */}
        <Grid item xs={12} md={7}>
          <Paper elevation={3} sx={{ p: 4, borderRadius: 3 }}>
            <Typography variant="h6" fontWeight="bold" mb={3}>Ma'lumotlaringiz</Typography>
            <Box component="form" onSubmit={handleSubmit}>
              <Stack spacing={3}>
                <TextField fullWidth label="Ismingiz" name="name" required variant="outlined" />
                <TextField fullWidth label="Telefon raqamingiz" name="phone" required variant="outlined" />
                <TextField fullWidth label="Yetkazib berish manzili" name="address" multiline rows={2} required variant="outlined" />
                
                <FormControl component="fieldset">
                  <FormLabel sx={{ fontWeight: 'bold', mb: 1 }}>To'lov usuli</FormLabel>
                  <RadioGroup row value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)}>
                    <FormControlLabel value="cash" control={<Radio />} label="Naqd" />
                    <FormControlLabel value="payme" control={<Radio />} label="Payme" />
                    <FormControlLabel value="click" control={<Radio />} label="Click" />
                  </RadioGroup>
                </FormControl>

                <Button type="submit" variant="contained" size="large" sx={{ py: 2, fontWeight: 'bold', fontSize: '1rem' }}>
                  Buyurtmani tasdiqlash
                </Button>
              </Stack>
            </Box>
          </Paper>
        </Grid>

        {/* SAVAT RO'YXATI */}
        <Grid item xs={12} md={5}>
          <Paper elevation={3} sx={{ p: 3, borderRadius: 3, bgcolor: '#fbfbfb' }}>
            <Typography variant="h6" fontWeight="bold" mb={2}>Savatdagi mahsulotlar</Typography>
            <List>
              {cart.map((item) => (
                <ListItem key={item.id} divider sx={{ px: 0, py: 2 }}>
                  <Box sx={{ width: '100%' }}>
                    <Typography variant="subtitle1" fontWeight="600">{item.title}</Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mt: 1 }}>
                      
                      {/* + / - Tugmalari */}
                      <Stack direction="row" alignItems="center" sx={{ border: '1px solid #ddd', borderRadius: 1 }}>
                        <IconButton size="small" onClick={() => decreaseQuantity(item.id)}>
                          <RemoveIcon fontSize="small" />
                        </IconButton>
                        <Typography sx={{ mx: 1, fontWeight: 'bold' }}>{item.quantity}</Typography>
                        <IconButton size="small" onClick={() => increaseQuantity(item.id)}>
                          <AddIcon fontSize="small" />
                        </IconButton>
                      </Stack>

                      <Typography fontWeight="bold" color="primary">
                        $${(item.price * item.quantity).toFixed(2)}
                      </Typography>

                      <IconButton onClick={() => removeFromCart(item.id)} color="error" size="small">
                        <DeleteIcon />
                      </IconButton>
                    </Box>
                  </Box>
                </ListItem>
              ))}
            </List>
            
            <Box sx={{ mt: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Typography variant="h6">Umumiy summa:</Typography>
              <Typography variant="h5" color="primary" fontWeight="bold">
                $${totalPrice.toFixed(2)}
              </Typography>
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};

export default CheckoutPage;