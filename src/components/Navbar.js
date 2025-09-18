import { AppBar, Toolbar, Typography, Button,Box } from "@mui/material";
import { Link } from "react-router-dom";
import agroimg from './ssagro.jpg'

const style = {
    img:{
        height:"45px",
        width:"50px",
        obejctFit:"cover"
    }
}

export default function Navbar() {
  return (
    <AppBar position="sticky" sx={{ background: "linear-gradient(160deg, #004d40, #1b5e20)",height:"70px",display:"flex",justifyContent:"center"}}>
      <Toolbar>
        <Box sx={{ flexGrow: 1,display:"flex", alignContent:"center" }}>
          <Box component='img' src={agroimg} alt="Logo" sx={style.img}/>
        </Box>
        <Typography sx={{fontWeight:600, fontSize:"13px", margin:"0px 6px", textDecoration:"none"}} color="inherit" component={Link} to="/">Home</Typography>
        <Typography sx={{fontWeight:600, fontSize:"13px", margin:"0px 6px", textDecoration:"none"}} color="inherit" component={Link} to="/products">Products</Typography>
        <Typography sx={{fontWeight:600, fontSize:"13px", margin:"0px 6px", textDecoration:"none"}} color="inherit" component={Link} to="/about">About</Typography>
        <Typography sx={{fontWeight:600, fontSize:"13px", margin:"0px 6px", textDecoration:"none"}} color="inherit" component={Link} to="/contact">Contact</Typography>
      </Toolbar>
    </AppBar>
  );
}
