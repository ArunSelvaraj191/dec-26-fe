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
import axios from "axios";

const Login = () => {
  const BE_API = import.meta.env.VITE_BE_API;
  console.log("BE_API =>", BE_API);
  const navigate = useNavigate();
  const [userDetails, setUserDetails] = useState({
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);

  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setUserDetails((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleLogin = () => {
    if (!userDetails.email || !userDetails.password) {
      return alert("All Fields are Required");
    }
    console.log(userDetails);
    setLoading(true);
    axios
      .post(`${BE_API}/login`, userDetails)
      .then((response) => {
        console.log("Response =>", response);
        if (response.status == 200) {
          setLoading(false);
          handleReset();
          navigate("/dashboard");
          return alert(response.data.message);
        }
      })
      .catch((error) => {
        setLoading(false);
        console.log(error.response);
        return alert(error.response.data.message);
      });
  };

  const handleReset = () => {
    setUserDetails({
      email: "",
      password: "",
    });
  };

  // const [count, setCount] = useState(0); // const [state,setState] = useState(initialState)
  // const [btnDisable, setBtnDisable] = useState(false);

  // useEffect(() => {
  //   console.log("Login Component updating - Updating call", count);
  //   if (count == 10) {
  //     setBtnDisable(true);
  //   }
  // }, [count]);

  // useEffect(() => {
  //   console.log("Login Component mounting - Initial call");
  //   return () => {
  //     console.log("Login Component Unmounting - Final call");
  //     //   if (count < 10) {
  //     //     alert("Need a count of 10");
  //     //     navigate("/");
  //     //   }
  //   };
  // }, []);
  return (
    <>
      <h3>Login</h3>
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
      <Box
        sx={{ marginTop: 2, display: "flex", justifyContent: "center", gap: 6 }}
      >
        <Button variant="contained" onClick={handleReset}>
          Reset
        </Button>
        <Button variant="contained" onClick={handleLogin} disabled={loading}>
          Login
        </Button>
      </Box>
      <Box sx={{ marginTop: 2 }}>
        <Button variant="outlined" onClick={() => navigate("/register")}>
          If you don't hava account? Register
        </Button>
      </Box>
      <>
        {/* <div>
          <Button
            type="button"
            variant="contained"
            onClick={() => setCount((prevState) => prevState + 1)}
            disabled={btnDisable}
          >
            Count is {count}
          </Button>
        </div> */}
      </>
    </>
  );
};

export default Login;
