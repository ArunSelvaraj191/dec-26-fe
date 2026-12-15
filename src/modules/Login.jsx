import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@mui/material";

const Login = () => {
  const navigate = useNavigate();

  const [count, setCount] = useState(0); // const [state,setState] = useState(initialState)
  const [btnDisable, setBtnDisable] = useState(false);

  useEffect(() => {
    console.log("Login Component updating - Updating call", count);
    if (count == 10) {
      setBtnDisable(true);
    }
  }, [count]);

  useEffect(() => {
    console.log("Login Component mounting - Initial call");
    return () => {
      console.log("Login Component Unmounting - Final call");
      //   if (count < 10) {
      //     alert("Need a count of 10");
      //     navigate("/");
      //   }
    };
  }, []);
  return (
    <>
      <h3>Login</h3>
      <div>
        <Button variant="contained" onClick={() => navigate("/register")}>
          Register
        </Button>
      </div>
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
