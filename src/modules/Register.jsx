import { useEffect, useState } from "react";
import {
  Button,
  TextField,
  Box,
  OutlinedInput,
  InputAdornment,
  IconButton,
  FormControl,
  InputLabel,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";

const Register = () => {
  const navigate = useNavigate();
  const [userDetails, setUserDetails] = useState({
    username: "",
    email: "",
    password: "",
    cpassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showCPassword, setShowCPassword] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setUserDetails((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleRegister = () => {
    if (
      !userDetails.username ||
      !userDetails.email ||
      !userDetails.password ||
      !userDetails.cpassword
    ) {
      return alert("All Fields are Required");
    } else if (userDetails.password != userDetails.cpassword) {
      return alert("Passwords doesn't match!");
    }
    console.log(userDetails);
  };

  const handleReset = () => {
    setUserDetails({
      username: "",
      email: "",
      password: "",
      cpassword: "",
    });
  };

  // useEffect(() => {
  //   console.log("Register Component mounting - Initial call");
  //   return () => {
  //     console.log("Register Component Unmounting - Final call");
  //   };
  // }, []);
  return (
    <>
      <h3>Register</h3>
      <Box>
        <TextField
          required
          label="Username"
          name="username"
          placeholder="Enter your Username"
          onChange={handleChange}
          value={userDetails.username}
        />
      </Box>
      <Box sx={{ marginTop: 2 }}>
        <TextField
          required
          label="Email"
          name="email"
          placeholder="Enter your Email"
          onChange={handleChange}
          value={userDetails.email}
        />
      </Box>
      <Box sx={{ marginTop: 2 }}>
        <FormControl sx={{ m: 1, width: "25ch" }} variant="outlined">
          <InputLabel>Password</InputLabel>
          <OutlinedInput
            name="password"
            onChange={handleChange}
            type={showPassword ? "text" : "password"}
            endAdornment={
              <InputAdornment position="end">
                <IconButton
                  onClick={() => setShowPassword(!showPassword)}
                  edge="end"
                >
                  {showPassword ? <VisibilityOff /> : <Visibility />}
                </IconButton>
              </InputAdornment>
            }
            label="Password"
            value={userDetails.password}
          />
        </FormControl>
      </Box>
      <Box sx={{ marginTop: 2 }}>
        <FormControl sx={{ m: 1, width: "25ch" }} variant="outlined">
          <InputLabel>Confirm Password</InputLabel>
          <OutlinedInput
            name="cpassword"
            onChange={handleChange}
            type={showCPassword ? "text" : "password"}
            endAdornment={
              <InputAdornment position="end">
                <IconButton
                  onClick={() => setShowCPassword(!showCPassword)}
                  edge="end"
                >
                  {showCPassword ? <VisibilityOff /> : <Visibility />}
                </IconButton>
              </InputAdornment>
            }
            label="Confirm Password"
            value={userDetails.cpassword}
          />
        </FormControl>
      </Box>
      <Box
        sx={{ marginTop: 2, display: "flex", justifyContent: "center", gap: 6 }}
      >
        <Button variant="contained" onClick={handleRegister}>
          Register
        </Button>
        <Button variant="contained" onClick={handleReset}>
          Reset
        </Button>
      </Box>
      <Box sx={{ marginTop: 2 }}>
        <Button variant="contained" onClick={() => navigate("/")}>
          Login
        </Button>
      </Box>
    </>
  );
};

export default Register;
