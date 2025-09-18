import { useRef } from "react";
import emailjs from "emailjs-com";
import { Box, TextField, Button, Typography, Paper } from "@mui/material";

export default function Contact() {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();
    emailjs.sendForm(
      "YOUR_SERVICE_ID",
      "YOUR_TEMPLATE_ID",
      form.current,
      "YOUR_USER_ID"
    )
    .then(() => {
      alert("Message Sent Successfully!");
    }, () => {
      alert("Failed to send message. Try again.");
    });
  };

  return (
    <Box display="flex" justifyContent="center" alignItems="center" p={3}>
      <Paper elevation={5} sx={{ p: 4, maxWidth: 500, borderRadius: 3 }}>
        <Typography variant="h5" fontWeight="bold" mb={2}>
          Contact Us
        </Typography>
        <form ref={form} onSubmit={sendEmail}>
          <TextField fullWidth label="Name" name="user_name" margin="normal" required />
          <TextField fullWidth label="Email" name="user_email" margin="normal" required />
          <TextField fullWidth label="Message" name="message" multiline rows={4} margin="normal" required />
          <Button type="submit" variant="contained" sx={{ mt: 2, borderRadius: 2 }}>
            Send Message
          </Button>
        </form>
      </Paper>
    </Box>
  );
}
