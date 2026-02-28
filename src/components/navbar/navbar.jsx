import React, { useContext, useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  AppBar, Toolbar, Typography, Button, Stack, Container, Badge,
  IconButton, Box, Menu, MenuItem, Avatar, Tooltip, Divider, Drawer, List, ListItem, ListItemText,
  TextField, InputAdornment
} from '@mui/material';

import DevicesIcon from '@mui/icons-material/Devices';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import MenuIcon from '@mui/icons-material/Menu';
import LogoutIcon from '@mui/icons-material/Logout';
import SearchIcon from '@mui/icons-material/Search';

import { CartContext } from '../../context/CartContext';

const Navbar = () => {
  const { cart, searchTerm, setSearchTerm } = useContext(CartContext);
  const navigate = useNavigate();
  const location = useLocation(); // Hozirgi sahifani aniqlash uchun

  const user = JSON.parse(localStorage.getItem('user'));
  const [mobileOpen, setMobileOpen] = useState(false);
  const [anchorElUser, setAnchorElUser] = useState(null);

  // === QIDIRUV FUNKSIYASI ===
  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);

    // Agar foydalanuvchi biror narsa yozsa va u mahsulotlar sahifasida bo'lmasa
    if (value.trim() !== "" && location.pathname !== '/menucard') {
      navigate('/menucard'); // Uni mahsulotlar sahifasiga olib o'tamiz
    }
  };
  const handleOpenUserMenu = (event) => setAnchorElUser(event.currentTarget);
  const handleCloseUserMenu = () => setAnchorElUser(null);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
    window.location.reload();
  };

  const navItems = [
    { label: 'Home', path: '/' },
    { label: 'Products', path: '/menucard' },
    { label: 'About', path: '/about' },
    { label: 'Contact', path: '/contact' },
  ];

  return (
    <AppBar position="sticky" elevation={0} sx={{ backgroundColor: '#1a237e' }}>
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ minHeight: '64px' }}>
          <IconButton
            color="inherit"
            edge="start"
            onClick={() => setMobileOpen(true)}
            sx={{ mr: 2, display: { md: 'none' } }}
          >
            <MenuIcon />
          </IconButton>

          <Stack
            component={Link} to="/"
            direction="row" alignItems="center"
            sx={{ textDecoration: 'none', color: 'white', flexGrow: { xs: 1, md: 0 }, mr: 4 }}
          >
            <DevicesIcon sx={{ mr: 1, display: { xs: 'none', sm: 'block' } }} />
            <Typography variant="h6" sx={{ fontWeight: 'bold' }}>PRODUCTS-SHOP</Typography>
          </Stack>

          {/* === QIDIRUV MAYDONI (DESKTOP) === */}
          <Box sx={{ flexGrow: 1, display: { xs: 'none', sm: 'flex' }, justifyContent: 'center' }}>
            <TextField
              size="small"
              placeholder="Mahsulot qidirish..."
              value={searchTerm}
              onChange={handleSearchChange} // Yangi funksiya ulandi
              sx={{
                bgcolor: 'rgba(255, 255, 255, 0.15)',
                borderRadius: 2,
                width: '100%',
                maxWidth: '400px',
                '& .MuiOutlinedInput-root': {
                  color: 'white',
                  '& fieldset': { border: 'none' },
                },
                input: { '&::placeholder': { color: '#ccc', opacity: 1 } }
              }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon sx={{ color: '#ccc' }} />
                  </InputAdornment>
                ),
              }}
            />
          </Box>

          <Box sx={{ display: { xs: 'none', md: 'block' }, ml: 2 }}>
            {navItems.map((item) => (
              <Button
                key={item.label}
                component={Link} to={item.path}
                color="inherit"
                sx={{ px: 2, height: '60px', borderRadius: 0, textTransform: 'none' }}
              >
                {item.label}
              </Button>
            ))}
          </Box>

          <Stack direction="row" spacing={1} alignItems="center" sx={{ ml: 2 }}>
            <IconButton component={Link} to="/cart" color="inherit">
              <Badge badgeContent={cart.length} color="error">
                <ShoppingCartIcon />
              </Badge>
            </IconButton>

            {user ? (
              <Box sx={{ flexGrow: 0 }}>
                <Tooltip title="Profilni ochish">
                  <IconButton onClick={handleOpenUserMenu} sx={{ p: 0, ml: 1 }}>
                    <Avatar alt={user.firstName} src={user.image} sx={{ border: '2px solid white' }} />
                  </IconButton>
                </Tooltip>
                <Menu
                  sx={{ mt: '45px' }}
                  anchorEl={anchorElUser}
                  open={Boolean(anchorElUser)}
                  onClose={handleCloseUserMenu}
                >
                  <MenuItem disabled>
                    <Typography textAlign="center">{user.firstName} {user.lastName}</Typography>
                  </MenuItem>
                  <Divider />
                  <MenuItem onClick={handleLogout}>
                    <LogoutIcon fontSize="small" sx={{ mr: 1 }} />
                    <Typography textAlign="center">Chiqish</Typography>
                  </MenuItem>
                </Menu>
              </Box>
            ) : (
              <Button variant="contained" color="secondary" component={Link} to="/login" sx={{ ml: 1, display: { xs: 'none', sm: 'inline-flex' } }}>
                Kirish
              </Button>
            )}
          </Stack>
        </Toolbar>
      </Container>

      {/* MOBILE DRAWER */}
      <Drawer anchor="left" open={mobileOpen} onClose={() => setMobileOpen(false)}>
        <Box sx={{ width: 280 }} role="presentation">
          <Typography variant="h6" sx={{ p: 2, fontWeight: 'bold', color: '#1a237e' }}>GADGET-SHOP</Typography>
          <Divider />
          <Box sx={{ p: 2 }}>
            <TextField
              fullWidth
              size="small"
              placeholder="Qidirish..."
              value={searchTerm}
              onChange={handleSearchChange} // Mobil uchun ham bir xil mantiq
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon />
                  </InputAdornment>
                ),
              }}
            />
          </Box>
          <List onClick={() => setMobileOpen(false)}>
            {navItems.map((item) => (
              <ListItem button key={item.label} component={Link} to={item.path}>
                <ListItemText primary={item.label} />
              </ListItem>
            ))}
          </List>
        </Box>
      </Drawer>
    </AppBar>
  );
};

export default Navbar;