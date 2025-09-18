import { Container, Typography, Grid, Button, Box } from "@mui/material";
import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import products from "../data/products";
import { LocalShipping, Spa, Groups } from "@mui/icons-material";
import CurrencyRupeeIcon from "@mui/icons-material/CurrencyRupee";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import EmailIcon from "@mui/icons-material/Email";
import { useNavigate } from "react-router-dom";

const style = {
    // main:{
    //     backgroundImage: `url('/images/agri.jpg')`,
    //     backgroundSize: "cover",
    //     backgroundRepeat: "no-repeat",
    //     backgroundPosition: "center",
    //     minHeight: "90vh",
    //     marginTop: "0px",
    //     display:"flex",
    //     alignItems:"center",
    //     padding:{xs:"10px"},
    //     flexDirection:"column"
    // },
    subtext:{
        fontSize:"18px",               
        textShadow: "2px 2px 10px rgba(0,0,0,0.6)", 
        letterSpacing: "1px",        
        margin:"20px 0px",
        padding:{xs:"0px 10px",sm:"0px 10px",md:"0px 200px"},
        textAlign:{xs:"left",sm:"center",md:"center"},
        fontFamily: "Poppins, sans-serif",
        color: {xs:"#083407ff",sm:"#083407ff",md:"#000000ff"},
        textShadow: "1px 1px 3px rgba(0,0,0,0.4)",
        fontStyle: "italic"
    },
    span:{
        background: "linear-gradient(90deg, #5b935cff, #8BC34A)",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        fontWeight: "900",
    },
    btn:{
        mb:0,
        mt: 4,
        px: 4,
        py: 1.5,
        borderRadius: "30px",
        fontWeight: "bold",
        fontSize: "1rem",
        textTransform: "none",
        background: "linear-gradient(135deg, #0c6210, #4caf50)",
        color: "#ffffffff",
        boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
        transition: "all 0.3s ease-in-out",
        "&:hover": {
        background: "linear-gradient(135deg, #094b0c, #3b8d40)",
        transform: "scale(1.05)",
        boxShadow: "0 6px 15px rgba(0,0,0,0.3)",
        }
    },
    featured:{
        fontWeight: "bold",
        mb: 2,
        mt: 4,
        fontSize: { xs: "22px", sm: "28px", md: "34px" },
        color: "#080808ff", 
        letterSpacing: "1px",
        textTransform: "uppercase",
        textShadow: "1px 1px 3px rgba(0,0,0,0.1)", 
    },
    feat:{
      fontWeight: 700,
      fontSize: { xs: "24px", sm: "30px", md: "34px" },
      color: "#036d53ff",
      textTransform: "uppercase",
      letterSpacing: "2px",
      mb: 3,
      fontFamily: "'Poppins', sans-serif"
    },
    // heroSection: {
    //   backgroundImage: `url('/images/agri.jpg')`,
    //   backgroundSize: "cover",
    //   backgroundPosition: "center",
    //   backgroundRepeat: "no-repeat",
    //   minHeight: { xs: "70vh", md: "90vh" }, // responsive height
    //   display: "flex",
    //   flexDirection: "column",
    //   justifyContent: "center",
    //   alignItems: "center",
    //   textAlign: "center",
    //   px: { xs: 2, sm: 4, md: 10 },
    //   py: { xs: 6, sm: 8, md: 10 },
    //   color: "#fff",
    // },

    // headline: {
    //   fontSize: { xs: "26px", sm: "36px", md: "48px" },
    //   fontWeight: 800,
    //   color: "#ffffff",
    //   textShadow: "2px 2px 12px rgba(0,0,0,0.7)",
    //   letterSpacing: "1.5px",
    //   lineHeight: 1.3,
    //   mb: 2,
    //   fontFamily: "'Poppins', sans-serif",
    // },

    // info: {
    //   fontSize: { xs: "16px", sm: "18px", md: "20px" },
    //   fontWeight: 400,
    //   color: "rgba(255, 255, 255, 0.95)", // white shade on bg
    //   textAlign: "center",
    //   maxWidth: "800px",
    //   mx: "auto",
    //   mb: 4,
    //   fontFamily: "'Roboto', sans-serif",
    //   lineHeight: 1.6,
    // },
    heroSection: {
      backgroundImage: `url('/images/agri.jpg')`,
      backgroundSize: "cover",
      backgroundRepeat: "no-repeat",
      backgroundPosition: "center",
      minHeight: "92vh",
      width: "100%",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      textAlign: "center",
      position: "relative",
      px: { xs: 2, sm: 4, md: 8 },
    },

    overlay: {
      background: "rgba(255, 255, 255, 0.6)",   
      borderRadius: "20px",
      padding: { xs: "20px", sm: "40px", md: "60px" },
      maxWidth: "900px",
      boxShadow: "0 8px 24px rgba(0,0,0,0.2)",
    },

    headline: {
      fontSize: { xs: "28px", sm: "40px", md: "52px" },
      fontWeight: 800,
      color:"#305216ff",
      lineHeight: 1.3,
      mb: 3,
      fontFamily: "'Poppins', sans-serif",
    },

    info: {
      fontSize: { xs: "16px", sm: "18px", md: "22px" },
      fontWeight: 400,
      color: "rgba(0, 61, 76, 0.9)",
      lineHeight: 1.6,
      fontFamily: "'Roboto', sans-serif",
    },

    featuredSection: {
      width: "100%",
      background: "linear-gradient(135deg, #d4eafcff, #e6f8caff)", // soft bg
      py: { xs: 6, md: 5 },
      px: { xs: 2, sm: 4, md: 5 },
      textAlign: "center",
      // background:"#f1f8e9"
    },
}
export default function Home() {
  const featuredProducts = products.slice(0, 3);
  const navigate = useNavigate();

  const handleClick = () => {
  navigate("/products");
  window.scrollTo(0, 0);
  };

  return (
    <>
    {/* <Box sx={style.heroSection}> 
      <Typography sx={style.headline}>
        🌱 Boost Plant Strength, Naturally with{" "}
        <Box component="span" sx={style.span}>SSAgro</Box>{" "}...!
      </Typography>

      <Typography sx={style.info}>
        <Box component="span" sx={{ fontWeight: 800, color: "#015f20ff" }}>SS Agro</Box>{" "}
        provides eco-friendly products that support farmers, strengthen crops, and
        ensure better harvests for the future.
      </Typography>
    </Box> */}
    <Box sx={style.heroSection}>
      <Box sx={style.overlay}>
        <Typography sx={style.headline}>
          🌱 Boost Plant Strength, Naturally with{" "}
          <Box component="span" sx={style.span}>SSAgro</Box>{" "}...!
        </Typography>

        <Typography sx={style.info}>
          <Box component="span" sx={{ fontWeight: 800, color: "#015f20ff" }}>SS Agro</Box>{" "}
          provides eco-friendly products that support farmers, strengthen crops, and
          ensure better harvests for the future.
        </Typography>
      </Box>
    </Box>

    <Box sx={style.featuredSection}>
      <Typography variant="h4" align="center" sx={{ fontWeight: "bold", mb: 4, color: "#1b5e20" }}>Featured Products</Typography>
      <Grid container spacing={3} justifyContent="center">
        {featuredProducts.map((p) => (
          <Grid item xs={12} sm={6} md={4} key={p.id}>
            <ProductCard product={p} />
          </Grid>
        ))}
      </Grid>
      <Button variant="contained" onClick={handleClick} sx={style.btn}>
        🌿 See All Products
      </Button>
    </Box>
    <Box
        sx={{
          py: 6,
          px: 3,
          textAlign: "center",
          background: "linear-gradient(135deg, #f6c8c8ff, #c5f6c9ff)", 
        }}
      >
        <Typography variant="h4" sx={{ fontWeight: "bold", color: "#1b5e20", mb: 2 }}>
          About Us
        </Typography>
        <Typography
          sx={{
            maxWidth: "700px",
            margin: "0 auto",
            fontSize: { xs: "16px", md: "18px" },
            color: "#424242",
            mb: 3,
          }}
        >
          At <span style={{ fontWeight: "bold", color: "#2e7d32" }}>SS Agro</span>, we empower farmers with natural and effective agricultural products. Our mission is to deliver eco-friendly plant boosters and fertilizers that strengthen crops while protecting the environment for future generations.
        </Typography>
        <Button
          variant="contained"
          component={Link}
          to="/about"
          sx={{
            borderRadius: "25px",
            px: 4,
            py: 1.2,
            background: "linear-gradient(135deg, #2e7d32, #66bb6a)",
            color: "#fff",
            fontWeight: "bold",
            "&:hover": { background: "linear-gradient(135deg, #1b5e20, #388e3c)" },
          }}
        >
          Know More
        </Button>
    </Box>

    {/* Why Choose Us */}
    <Box sx={{ py: 6, px: 3, backgroundColo: "#f1f8e9",background: "linear-gradient(135deg, #e6f8caff, #d4eafcff)", }}>
      <Typography variant="h4" align="center" sx={{ fontWeight: "bold", mb: 4, color: "#1b5e20" }}>Why Choose Us?</Typography>
      <Grid container spacing={3} justifyContent="center">
        {[
          { icon: <Spa fontSize="large" color="success" />, title: "Fresh & Organic", text: "Made from natural ingredients." },
          { icon: <LocalShipping fontSize="large" color="success" />, title: "Fast Delivery", text: "On time, every time." },
          { icon: <CurrencyRupeeIcon fontSize="large" color="success" />, title: "Affordable Prices", text: "Farmer-friendly rates." },
          { icon: <Groups fontSize="large" color="success" />, title: "Farmer Support", text: "Developed with farmers, for farmers." },
        ].map((item, i) => (
          <Grid item xs={12} sm={6} md={3} key={i}>
            <Box
              sx={{
                p: 3,
                borderRadius: "12px",
                backgroundColor: "#fff",
                textAlign: "center",
                boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
                transition: "all 0.3s",
                "&:hover": { transform: "translateY(-5px)", boxShadow: "0 6px 15px rgba(0,0,0,0.2)" },
              }}
            >
              {item.icon}
              <Typography variant="h6" sx={{ mt: 2, fontWeight: "bold", color: "#2e7d32" }}>
                {item.title}
              </Typography>
              <Typography sx={{ color: "#555", mt: 1,width:{xs:"200px",md:"auto"} }}>{item.text}</Typography>
            </Box>
          </Grid>
        ))}
      </Grid>
    </Box>

    {/* Contact CTA */}
    <Box
      sx={{
          py: 6,
          px: 3,
          textAlign: "center",
          background: "linear-gradient(135deg, #cbf1ceff, #f2c8c8ff)",
          color: "#fff",
      }}
      >
      <Typography
variant="h5"
sx={{
  fontWeight: 700,
  mb: 2,
  fontFamily: "'Poppins', 'Roboto', sans-serif", // modern clean font
  color: "#004d40", // deep green (consistent with navbar/footer)
  letterSpacing: "0.5px",
  textAlign: "center",
}}
>
Have questions about which product is best for your crops?
      </Typography>
      <Typography
      sx={{
          mb: 3,
          fontSize: { xs: "15px", md: "17px" },
          fontFamily: "'Roboto', sans-serif",
          color: "#37474f", // soft dark gray-blue for readability
          maxWidth: "600px",
          mx: "auto",
          lineHeight: 1.6,
          textAlign: "center",
      }}
      >
      We’re here to guide you with the right solutions.
      </Typography>

      {/* Buttons */}
      <Box sx={{ display: "flex", justifyContent: "center", gap: 2, flexWrap: "wrap" }}>
          {/* WhatsApp Button */}
          <Button
          variant="contained"
          href="https://wa.me/917020747574"
          target="_blank"
          rel="noopener noreferrer"
          startIcon={<WhatsAppIcon />}
          sx={{
              borderRadius: "25px",
              px: 4,
              py: 1.2,
              backgroundColor: "#25D366", // WhatsApp green
              color: "#fff",
              fontWeight: "bold",
              "&:hover": {
              backgroundColor: "#1ebe57",
              transform: "scale(1.05)",
              transition: "all 0.3s ease-in-out",
              },
          }}
          >
          Chat on WhatsApp
          </Button>

          {/* Contact Us Button */}
          <Button
          variant="contained"
          component={Link}
          to="/contact"
          startIcon={<EmailIcon />}
          sx={{
              borderRadius: "25px",
              px: 4,
              py: 1.2,
              backgroundColor: "#fff",
              color: "#2e7d32",
              fontWeight: "bold",
              "&:hover": {
              backgroundColor: "#f1f8e9",
              color: "#1b5e20",
              transform: "scale(1.05)",
              transition: "all 0.3s ease-in-out",
              },
          }}
          >
          Contact Us
          </Button>
      </Box>
      
    </Box>

    </>

  );
}
