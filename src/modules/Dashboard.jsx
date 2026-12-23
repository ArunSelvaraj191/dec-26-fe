import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  MenuItem,
  Select,
  Stack,
  Typography,
  Divider,
  IconButton,
  CardActions,
  TextField,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import SaveAltIcon from "@mui/icons-material/SaveAlt";

import {
  Add as AddIcon,
  PeopleAlt as PeopleIcon,
  ShoppingCart as OrdersIcon,
  TrendingUp as RevenueIcon,
  ArrowUpward as ArrowUpIcon,
  MoreHoriz as MoreIcon,
} from "@mui/icons-material";
import { useEffect } from "react";
import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const stats = [
  {
    label: "Total Revenue",
    value: "$24,780",
    change: "+12.5%",
    subtitle: "vs last month",
    color: "#6366f1",
    bg: "#eef0ff",
    icon: RevenueIcon,
  },
  {
    label: "Total Orders",
    value: "1,245",
    change: "+8.2%",
    subtitle: "vs last month",
    color: "#10b981",
    bg: "#e8faf3",
    icon: OrdersIcon,
  },
  {
    label: "Total Customers",
    value: "892",
    change: "+5.4%",
    subtitle: "vs last month",
    color: "#f59e0b",
    bg: "#fff5df",
    icon: PeopleIcon,
  },
];

const chart = [38, 52, 44, 68, 56, 82, 74, 92, 78, 88, 70, 96];

const activities = [
  {
    title: "New order received",
    time: "2 hours ago",
    color: "#6366f1",
    bg: "#eef0ff",
  },
  {
    title: "Payment completed",
    time: "3 hours ago",
    color: "#10b981",
    bg: "#e8faf3",
  },
  {
    title: "Customer signed up",
    time: "4 hours ago",
    color: "#f59e0b",
    bg: "#fff5df",
  },
];

const cardStyle = {
  height: "100%",
  borderRadius: "18px",
  border: "1px solid #eef0f5",
  boxShadow: "0 4px 20px rgba(30, 41, 59, 0.035)",
  backgroundColor: "#ffffff",
  transition: "all 0.25s ease",
  "&:hover": {
    boxShadow: "0 8px 28px rgba(30, 41, 59, 0.07)",
    transform: "translateY(-2px)",
  },
};

const Dashboard = () => {
  const BE_API = import.meta.env.VITE_BE_API;
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [userEditId, setUserEditId] = useState(null);
  const [userName, setUserName] = useState("");

  const handleEdit = (id, name) => {
    setUserEditId(id);
    setUserName(name);
  };

  const handleDelete = async (id) => {
    console.log("::::", id);
    await axios
      .delete(`${BE_API}/users/${id}`)
      .then((response) => {
        console.log("response ::::", response);
        if (response.status == 200) {
          fetchUsers();
          return alert(response.data.message);
        }
      })
      .catch((error) => {
        return alert(error.response.data.message);
      });
  };

  const handleChange = (event) => {
    const { value } = event.target;
    setUserName(value);
  };

  const handleUpdate = async () => {
    const payload = {
      _id: userEditId,
      username: userName,
    };
    await axios
      .put(`${BE_API}/users`, payload)
      .then((response) => {
        console.log("response ::::", response);
        if (response.status == 200) {
          setUserEditId(null);
          setUserName("");
          fetchUsers();
          return alert(response.data.message);
        }
      })
      .catch((error) => {
        return alert(error.response.data.message);
      });
  };

  const fetchUsers = async () => {
    await axios
      .get(`${BE_API}/users`)
      .then((response) => {
        if (response.status == 200) {
          setUsers(response.data.users);
        }
      })
      .catch((error) => {
        return alert(error.response.data.message);
      });
  };
  useEffect(() => {
    fetchUsers();
  }, []);
  return (
    <>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, 1fr)",
            md: "repeat(3, 1fr)",
          },
          gap: 2,
        }}
      >
        <Box sx={{ gridColumn: "1 / -1" }}>
          <Typography variant="h5" component="h1" fontWeight={700}>
            Users List
          </Typography>
        </Box>
        {users?.map((user) => {
          return (
            <Card
              key={user._id || user.email}
              sx={{
                ...cardStyle,
                display: "flex",
                flexDirection: "column",
                minHeight: 150,
              }}
            >
              <CardContent sx={{ flexGrow: 1, p: 3, pb: 2 }}>
                {user._id == userEditId ? (
                  <TextField value={userName} onChange={handleChange} />
                ) : (
                  <Typography variant="h6" fontWeight={700} noWrap>
                    {user.username || "Username not available"}
                  </Typography>
                )}
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mt: 0.75, wordBreak: "break-word" }}
                >
                  {user.email}
                </Typography>
              </CardContent>
              <Divider />
              <CardActions sx={{ justifyContent: "flex-end", px: 2, py: 1 }}>
                {user._id == userEditId ? (
                  <IconButton aria-label="Save user" size="small">
                    <SaveAltIcon color="primary" onClick={handleUpdate} />
                  </IconButton>
                ) : (
                  <IconButton
                    aria-label="Edit user"
                    size="small"
                    onClick={() => handleEdit(user._id, user.username)}
                  >
                    <EditIcon color="primary" />
                  </IconButton>
                )}
                <IconButton
                  aria-label="Delete user"
                  size="small"
                  onClick={() => handleDelete(user._id)}
                >
                  <DeleteIcon color="error" />
                </IconButton>
              </CardActions>
            </Card>
          );
        })}
      </Box>
      <Box sx={{ marginTop: 2 }}>
        <Button variant="contained" onClick={() => navigate("/")}>
          Logout
        </Button>
      </Box>
    </>
  );
};

export default Dashboard;
