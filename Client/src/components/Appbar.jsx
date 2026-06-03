import * as React from 'react';
// import { library } from '@fortawesome/fontawesome-svg-core'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCartShopping } from '@fortawesome/free-solid-svg-icons';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Menu from '@mui/material/Menu';
import MenuIcon from '@mui/icons-material/Menu';
import Container from '@mui/material/Container';
// import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import Tooltip from '@mui/material/Tooltip';
import MenuItem from '@mui/material/MenuItem';
// import AdbIcon from '@mui/icons-material/Adb';
import SettingsIcon from '@mui/icons-material/Settings';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Modal from '@mui/material/Modal';
import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import axios from 'axios';
import Products from './Products';
// import Home from './Home';
import Help from './Help';
import Addtocart from './Addtocart';
import { Badge } from '@mui/material';
import { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';
import ProductAdd from './ProductAdd';
import Contact from './Contact';
import HomePage from './HomePage';

// import { useNavigate } from 'react-router-dom';
// const settings = ['Profile', 'Account', 'Dashboard', 'Logout'];
const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: { xs: '60%', sm: 400 },
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
  display: 'flex',
  flexDirection: 'column',
  gap: 3
};

function Appbar() {
  const [anchorElNav, setAnchorElNav] = React.useState(null);
  const [anchorElUser, setAnchorElUser] = React.useState(null);
  const [open, setOpen] = useState(false);
  // const [isAdmin, setIsAdmin] = useState(false);
  const navigate = useNavigate();
  const { user, setUser } = useContext(AuthContext);
  const { cartItems, handleAddToCart, handleRemoveFromCart } = useContext(CartContext);
  const pages = [{ label: 'Home', component: HomePage },
  { label: 'Products', component: Products },
  // { label: 'Pricing', component: Products },
  { label: 'Add Product', component: ProductAdd },
  { label: 'Contact', component: Contact },
  { label: 'Help', component: Help },
  {
    label: <IconButton>
      <Badge
        badgeContent={cartItems.length}
        color='error'
        invisible={cartItems.length === 0}>
        <FontAwesomeIcon icon={faCartShopping} />
      </Badge>
    </IconButton>, component: Addtocart
  }
    // {label:'Logout',component: Login}
  ];
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);
  // const navigate = useNavigate();
  const [username, setUsername] = useState();
  const [password, setPassword] = useState();
  const [showPassword, setShowPassword] = useState(false);
  const handleClickShowPassword = () => setShowPassword(prev => !prev);
  const [Activetab, setActivetab] = useState(0);
  const ActiveComponent = pages[Activetab]?.component || HomePage;
  
  const handleLogin = async () => {
    try {
      const response = await axios.post(
        "https://mern-ecommerce-api-vert.vercel.app/admin/login",
        {
          username: username.trim().toLowerCase(),
          password
        }
      );

      console.log("FULL RESPONSE:", response.data);

      if (response.status === 200) {
        const userData = {
          username: response.data.username,
          role: response.data.role
        };

        setUser(userData);
        localStorage.setItem("user", JSON.stringify(userData));
        localStorage.setItem("token", response.data.token);

        handleClose();
        alert("Admin logged in successfully");
      }

    } catch (err) {
      console.error("ERROR:", err.response?.data || err.message);
      alert(err.response?.data?.message || "Login failed");
    }
  };
  const handleOpenNavMenu = (event) => {
    setAnchorElNav(event.currentTarget);
  };
  const handleOpenUserMenu = (event) => {
    setAnchorElUser(event.currentTarget);
  };

  const handleCloseNavMenu = () => {
    setAnchorElNav(null);
  };

  const handleCloseUserMenu = () => {
    setAnchorElUser(null);
  };
  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <>
      <AppBar position="fixed" sx={{ bgcolor: 'brown' }}>
        <Container maxWidth="xl" >
          <Toolbar disableGutters>
            {/* <AdbIcon sx={{ display: { xs: 'none', md: 'flex' }, mr: 1 }} /> */}
            <Typography
              variant="h6"
              noWrap
              component="a"
              onClick={() => setActivetab(0)}
              sx={{
                mr: 2,
                display: { xs: 'none', md: 'flex' },
                fontFamily: 'monospace',
                fontWeight: 700,
                letterSpacing: '.3rem',
                color: 'inherit',
                textDecoration: 'none',
                cursor: 'pointer'
              }}
            >

              GoKart Shopping
              {/* {user && user.role!=='Admin' &&(<Typography variant='h6'> Hello,{user?.username}</Typography>)} */}
              {/* <FontAwesomeIcon icon="fa-solid fa-cart-plus" shake /> */}
            </Typography>
            <Box sx={{ flexGrow: 1, display: { xs: 'flex', md: 'none' } }}>
              <IconButton
                size="large"
                aria-label="account of current user"
                aria-controls="menu-appbar"
                aria-haspopup="true"
                onClick={handleOpenNavMenu}
                color="inherit"
              >
                <MenuIcon />
              </IconButton>
              <Menu
                id="menu-appbar"
                anchorEl={anchorElNav}
                anchorOrigin={{
                  vertical: 'bottom',
                  horizontal: 'left',
                }}
                keepMounted
                transformOrigin={{
                  vertical: 'top',
                  horizontal: 'left',
                }}
                open={Boolean(anchorElNav)}
                onClose={handleCloseNavMenu}
                sx={{ display: { xs: 'block', md: 'none' } }}
              >
                {/* <Box>
                  {user && <Typography variant='h4'> Hello,{user.username}</Typography>}
                </Box> */}
                {pages.filter(page => page.component !== Addtocart).map((page, index) => (
                  <MenuItem key={index} onClick={() => {
                    handleCloseNavMenu();
                    // setActivetab(index);
                    if (page.label === "Add Product") {

                      if (user?.role === "Admin") {
                        setActivetab(index);
                      } else {
                        handleOpen();  // open admin modal
                      }

                    } else {
                      setActivetab(index);
                    }
                  }}>
                    <Typography sx={{ textAlign: 'center', textTransform: 'none' }}>{page.label}</Typography>
                  </MenuItem>
                ))}
              </Menu>
            </Box>
            {/*<AdbIcon sx={{ display: { xs: 'flex', md: 'none' }, mr: 1 }} />*/}
            <Typography
              variant="h5"
              noWrap
              component="a"
              onClick={() => setActivetab(0)}
              sx={{
                mr: 2,
                display: { xs: 'flex', md: 'none' },
                flexGrow: 1,
                fontFamily: 'monospace',
                fontWeight: 700,
                letterSpacing: '.3rem',
                color: 'inherit',
                textDecoration: 'none',
              }}
            >
              {/* {user && <Typography variant='h4'> Hello,{user.username}</Typography>} */}

              Gokart Shopping
              {/* <FontAwesomeIcon icon="fa-solid fa-cart-plus" shake /> */}
            </Typography>
            <Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' }, justifyContent: 'flex-end' }}>
              {pages.map((page, index) => (
                <Button
                  key={index}
                  onClick={() => {
                    handleCloseNavMenu();
                    setActivetab(index);
                    if (page.label === "Add Product") {

                      if (user?.role === "Admin") {
                        setActivetab(index);
                      } else {
                        handleOpen();
                      }

                    } else {
                      setActivetab(index);
                    }
                  }}
                  sx={{ my: 2, color: 'white', display: 'block', textTransform: 'none', fontSize: '20px' }}
                >
                  {page.label}
                </Button>
              ))}
            </Box>
            <Box sx={{ display: { xs: 'flex', md: 'none' } }}>
              <IconButton onClick={() => setActivetab(5)}>
                <Badge
                  badgeContent={cartItems.length}
                  color='error'
                  invisible={cartItems.length === 0}>
                  {/* <FontAwesomeIcon icon="fa-solid fa-cart-plus" size="3x" style={{Color:'white'}}/> */}
                  <FontAwesomeIcon icon={faCartShopping} />
                </Badge>
              </IconButton>
            </Box>
            <Box sx={{ flexGrow: 0 }}>
              <Tooltip title="Open settings">
                <IconButton onClick={handleOpenUserMenu} sx={{ p: 0 }}>
                  {/* <Avatar alt="Remy Sharp" src="/static/images/avatar/2.jpg" /> */}
                  <SettingsIcon sx={{
                    color:
                      'white'
                  }} />
                </IconButton>
              </Tooltip>
              <Menu
                sx={{ mt: '45px' }}
                id="menu-appbar"
                anchorEl={anchorElUser}
                anchorOrigin={{
                  vertical: 'top',
                  horizontal: 'right',
                }}
                keepMounted
                transformOrigin={{
                  vertical: 'top',
                  horizontal: 'right',
                }}
                open={Boolean(anchorElUser)}
                onClose={handleCloseUserMenu}
              >

                <MenuItem
                  onClick={() => {
                    handleCloseUserMenu();
                    handleOpen();
                  }}
                >
                  Admin
                </MenuItem>
                <MenuItem >
                  Account
                </MenuItem>
                <MenuItem onClick={() => setActivetab(0)} >
                  Dashboard
                </MenuItem>
                <MenuItem onClick={handleLogout} >
                  Logout
                </MenuItem>
              </Menu>
              <Modal
                open={open}
                onClose={(event, reason) => {
                  if (reason === "backdropClick") return;
                  handleClose();
                }}
                aria-labelledby="modal-title"
                disableEscapeKeyDown

              >
                <Box sx={style}>
                  <Typography variant='h5'>Admin Login</Typography>
                  <TextField
                    fullWidth
                    label="Username"
                    value={username}
                    autoCapitalize='none'
                    onChange={(e) => setUsername(e.target.value)}

                  />
                  <TextField
                    fullWidth
                    /*key={showPassword ? "text" : "password"}*/
                    label="Password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    InputProps={{
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton
                            type="button"
                            onClick={handleClickShowPassword}
                          >
                            {showPassword ? <VisibilityOff /> : <Visibility />}
                          </IconButton>
                        </InputAdornment>
                      )
                    }}
                  />
                  <Button
                    type="button"
                    variant="contained"
                    onClick={handleLogin}
                  >
                    Login
                  </Button>
                </Box>
              </Modal>
            </Box>
          </Toolbar>
        </Container>
      </AppBar>
      {/* <Box sx={{ pt: 2 }}>
         {Activetab === 1 ? (
          <Products handleAddToCart={handleAddToCart} />
        ) : Activetab === 5 ? (
          <Addtocart cartItems={cartItems} handleRemoveFromCart={handleRemoveFromCart} />
        ) : Activetab === 6 ? (
          <ProductAdd setActivetab={setActivetab}/>
        ): (
            <ActiveComponent setActivetab={setActivetab} />
        )} 

      </Box> */}
      <Box >
        <ActiveComponent
          handleAddToCart={handleAddToCart}
          cartItems={cartItems}
          handleRemoveFromCart={handleRemoveFromCart}
          setActivetab={setActivetab}
        />
      </Box>
    </>
  );
}
export default Appbar;