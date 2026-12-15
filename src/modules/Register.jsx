import { Button, TextField, Box } from "@mui/material";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const navigate = useNavigate();
  useEffect(() => {
    console.log("Register Component mounting - Initial call");
    return () => {
      console.log("Register Component Unmounting - Final call");
    };
  }, []);
  return (
    <>
      <h3>Register</h3>
      <Box>
        <TextField
          label="Username"
          name="username"
          placeholder="Enter your Username"
        />
      </Box>
      <Box sx={{ marginTop: 2 }}>
        <TextField label="Email" name="email" placeholder="Enter your Email" />
      </Box>
      <Box sx={{ marginTop: 2 }}>
        <TextField
          label="Password"
          name="password"
          placeholder="Enter your Password"
        />
      </Box>
      <Box sx={{ marginTop: 2 }}>
        <TextField
          label="Confirm Password"
          name="cpassword"
          placeholder="Enter your Confirm Password"
        />
      </Box>
      <Box
        sx={{ marginTop: 2, display: "flex", justifyContent: "center", gap: 6 }}
      >
        <Button variant="contained">Register</Button>
        <Button variant="contained" onClick={() => navigate("/")}>
          Login
        </Button>
      </Box>
    </>
  );
};

export default Register;
