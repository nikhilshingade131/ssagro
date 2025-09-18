import React from "react";
import { Box, Grid, Typography, Link, Button } from "@mui/material";
import { FaWhatsapp, FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import agroimg from "./ssagro.jpg";

const style = {
  main:{
    display:"flex",
    width:"100%",
    justifyContent:"space-between",
    flexDirection:{xs:"column",sm:"column",md:"row"},
    alignItems:{xs:"flex-start",md:"flex-start"},
    gap:{xs:"25px",md:"0px"}
  },
  whatsapp:{
    display:"flex",
    flexDirection:"column"
  }
}

export default function Footer() {
  return (
    <Box component="footer"  sx={{ background: "linear-gradient(160deg, #004d40, #1b5e20)",color: "#e0f2f1", py: 6, px: { xs: 3, sm: 6 },mt: 0, width:"100%"}}>
      <Box sx={style.main}>
        {/* Logo + About */}
        <Grid item xs={12} sm={6} md={3} textAlign={{ xs: "left", sm: "left" }}>
          <Box display="flex" alignItems="center" gap={2} mb={2} justifyContent={{ xs: "flex-start", sm: "flex-start" }}>
            <Box
              component="img"
              src={agroimg}
              alt="SS Agro"
              sx={{ width: 55, height: 55, borderRadius: "50%", border: "2px solid #a5d6a7" }}
            />
            <Typography variant="h6" fontWeight="bold" sx={{ color: "#fff" }}>
              SS Agro
            </Typography>
          </Box>
          <Typography variant="body2" sx={{ color: "#b2dfdb", maxWidth: 280, mx: { xs: "auto", sm: 0 } }}>
            Growing with trust. Providing the best agro products with quality
            and care. 🌱
          </Typography>
        </Grid>        
        {/* Quick Links */}        
        <Grid item xs={12} sm={6} md={3} textAlign={{ xs: "left", sm: "left", md: "left" }}>
          <Typography
            variant="h6"
            gutterBottom
            sx={{ borderBottom: "2px solid #80cbc4", display: "inline-block", mb: 2 }}
          >
            Quick Links
          </Typography>
          <Box display="flex" flexDirection="column" gap={1} alignItems={{ xs: "flex-start", sm: "flex-start", md: "flex-start" }}>
            {[
              { name: "Home", href: "/" },
              { name: "Products", href: "/products" },
              { name: "About", href: "/about" },
              { name: "Contact", href: "/contact" },
            ].map((link) => (
              <Link
                key={link.name}
                href={link.href}
                underline="hover"
                sx={{
                  color: "#e0f2f1",
                  fontSize: "0.95rem",
                  "&:hover": { color: "#80cbc4" },
                }}
              >
                {link.name}
              </Link>
            ))}
          </Box>
        </Grid>
        {/* Contact Info */}
        <Grid item xs={12} sm={6} md={3} textAlign={{ xs: "left", sm: "left", md: "left" }}>
          <Typography
            variant="h6"
            gutterBottom
            sx={{ borderBottom: "2px solid #80cbc4", display: "inline-block", mb: 2 }}
          >
            Contact
          </Typography>
          <Box display="flex" flexDirection="column" gap={1} alignItems={{ xs: "flex-start", sm: "flex-start", md: "flex-start" }}>
            <Box display="flex" alignItems="center" gap={1}>
              <FaPhoneAlt /> <Typography variant="body2">+91 98765 43210</Typography>
            </Box>
            <Box display="flex" alignItems="center" gap={1}>
              <FaEnvelope /> <Typography variant="body2">info@ssagro.com</Typography>
            </Box>
            <Box display="flex" alignItems="center" gap={1}>
              <FaMapMarkerAlt /> <Typography variant="body2">Pune, Maharashtra, India</Typography>
            </Box>
          </Box>
        </Grid> 
        <Box sx={style.whatsapp}>
          <Typography variant="h6" gutterBottom sx={{ borderBottom: "2px solid #80cbc4", display: "inline-block", mb: 2,width: "fit-content", }}>Connect</Typography>

          <Button href="https://wa.me/917020747574" target="_blank" rel="noopener noreferrer" startIcon={<FaWhatsapp />} variant="contained" sx={{bgcolor: "#25D366",color: "#fff","&:hover": { bgcolor: "#1DA851" },borderRadius: "25px",textTransform: "none",px: 2,py: 1,fontWeight: "bold",boxShadow: "0 4px 12px rgba(0,0,0,0.4)",}}>
            WhatsApp
          </Button>
        </Box> 
      </Box>

      {/* Bottom */}
      <Box
        sx={{
          borderTop: "1px solid rgba(255,255,255,0.2)",
          mt: 6,
          pt: 2,
          textAlign: "center",
        }}
      >
        <Typography variant="body2" sx={{ color: "#b2dfdb" }}>
          © 2025 SS Agro. All Rights Reserved.
        </Typography>
      </Box>
    </Box>
  );
}