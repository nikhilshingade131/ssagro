// import { Box, Card, CardContent, CardMedia, Typography } from "@mui/material";
// import { Link } from "react-router-dom";

// const style = {
//     card:{
//         height:"280px",
//         width:"200px",
//         display:"flex",
//         flexDirection:"column",
//         borderRadius:"7px",
//         boxShadow: 4,
//         textDecoration: "none",
//         color: "inherit",
//         cursor: "pointer",
//         alignItems:"center",
//         marginTop:"20px",
//         backgroundColor:"white",
//         border:"1px solid black"
//     },
//     cardimg:{
//         height:"200px",
//         width:"200px",
//         objectFit:"contain"
//     }
// }

// export default function ProductCard({ product }) {
//   return (
//     <Card component={Link} to={`/products/${product.id}`} sx={style.card}>
//       <CardMedia component="img" image={product.image} alt={product.name} sx={style.cardimg}/>
//       <Box sx={{backgroundColor:"red",height:"100%",width:"100%",padding:"4px",display:"flex",alignItems:"center",flexDirection:"column"}}>
//         <Typography variant="h6" fontWeight="bold">
//           {product.name}
//         </Typography>
//         <Typography variant="subtitle1" color="green">
//           {product.price}
//         </Typography>
//       </Box>
//     </Card>
//   );
// }

import { Box, Button, Card, CardContent, CardMedia, Typography } from "@mui/material";
import { Link } from "react-router-dom";

const style = {
  card: {
    height: "320px",
    width: "220px",
    display: "flex",
    flexDirection: "column",
    borderRadius: "16px",
    boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
    textDecoration: "none",
    color: "inherit",
    cursor: "pointer",
    alignItems: "center",
    marginTop: "20px",
    backgroundColor: "white",
    transition: "0.3s",
    "&:hover": {
      transform: "scale(1.05)",
      boxShadow: "0 6px 20px rgba(0,0,0,0.2)",
    },
  },
  cardimg: {
    height: "180px",
    width: "100%",
    objectFit: "contain",
    padding: "10px",
    backgroundColor: "#f9f9f9", 
    borderBottom: "1px solid #eee",
    borderTopLeftRadius: "16px",
    borderTopRightRadius: "16px",
  },
  contentBox: {
    height: "100%",
    width: "100%",
    padding: "10px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: "6px",
  },
  btn1:{
    mt: 0,
    borderRadius: "20px",
    textTransform: "none",
    fontWeight: "bold",
    px: 3,
    backgroundColor: "#4caf50",
    color: "#fff",
    "&:hover": {
    backgroundColor: "#fff",
    color: "#4caf50",
    border: "2px solid #4caf50",
    transform: "scale(1.05)",
    transition: "all 0.3s ease",
    },
  }
};

export default function ProductCard({ product }) {
  return (
    <Card component={Link} to={`/products/${product.id}`} sx={style.card}>
      <CardMedia component="img" image={product.image} alt={product.name} sx={style.cardimg}/>

      <Box sx={style.contentBox}>
        <Typography variant="h6" fontWeight="bold" sx={{ color: "#1b5e20", textAlign: "center" }}>
          {product.name}
        </Typography>

        <Typography variant="subtitle1" sx={{ fontWeight: "bold", color: "#2e7d32" }}>
          ₹{product.price}
        </Typography>

        <Button variant="contained" sx={style.btn1}> View Details </Button>
      </Box>
    </Card>
  );
}
