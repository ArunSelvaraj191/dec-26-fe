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
} from "@mui/material";

import {
  Add as AddIcon,
  PeopleAlt as PeopleIcon,
  ShoppingCart as OrdersIcon,
  TrendingUp as RevenueIcon,
  ArrowUpward as ArrowUpIcon,
  MoreHoriz as MoreIcon,
} from "@mui/icons-material";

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
  return (
    <Box
      component="main"
      sx={{
        minHeight: "100vh",
        width: "100%",
        bgcolor: "#f7f8fc",
        p: { xs: 2, sm: 3, md: 4 },
        boxSizing: "border-box",
        color: "#172033",
        overflowX: "hidden",
      }}
    >
      {/* Header */}
      <Stack
        direction={{ xs: "column", sm: "row" }}
        justifyContent="space-between"
        alignItems={{ xs: "flex-start", sm: "center" }}
        spacing={2}
        mb={3.5}
      >
        <Box>
          <Stack direction="row" alignItems="center" spacing={1}>
            <Typography
              fontSize={13}
              fontWeight={600}
              color="#8b92a5"
              letterSpacing={0.5}
            >
              OVERVIEW
            </Typography>

            <Chip
              label="Dashboard"
              size="small"
              sx={{
                height: 22,
                bgcolor: "#eef0ff",
                color: "#6366f1",
                fontSize: 10,
                fontWeight: 700,
              }}
            />
          </Stack>

          <Typography
            component="h1"
            fontSize={{ xs: 23, sm: 28 }}
            fontWeight={750}
            letterSpacing="-0.8px"
            mt={0.5}
          >
            Good morning, Alex 👋
          </Typography>

          <Typography fontSize={13} color="#969db0" mt={0.5}>
            Here's what's happening with your business today.
          </Typography>
        </Box>

        <Button
          variant="contained"
          startIcon={<AddIcon />}
          sx={{
            bgcolor: "#6366f1",
            borderRadius: "12px",
            px: 2.5,
            py: 1.3,
            textTransform: "none",
            fontWeight: 700,
            fontSize: 13,
            boxShadow: "0 5px 14px rgba(99, 102, 241, 0.22)",
            "&:hover": {
              bgcolor: "#5558df",
              boxShadow: "0 7px 18px rgba(99, 102, 241, 0.3)",
            },
          }}
        >
          New report
        </Button>
      </Stack>

      {/* Statistics */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, minmax(0, 1fr))",
            md: "repeat(3, minmax(0, 1fr))",
          },
          gap: 2,
          mb: 2.5,
        }}
      >
        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <Card key={item.label} sx={cardStyle}>
              <CardContent sx={{ p: 2.5, "&:last-child": { pb: 2.5 } }}>
                <Stack
                  direction="row"
                  justifyContent="space-between"
                  alignItems="center"
                >
                  <Typography fontSize={13} fontWeight={600} color="#8b92a5">
                    {item.label}
                  </Typography>

                  <Box
                    sx={{
                      width: 42,
                      height: 42,
                      borderRadius: "13px",
                      bgcolor: item.bg,
                      color: item.color,
                      display: "grid",
                      placeItems: "center",
                    }}
                  >
                    <Icon fontSize="small" />
                  </Box>
                </Stack>

                <Typography
                  fontSize={{ xs: 24, sm: 27 }}
                  fontWeight={750}
                  letterSpacing="-0.8px"
                  mt={1.5}
                >
                  {item.value}
                </Typography>

                <Stack
                  direction="row"
                  alignItems="center"
                  spacing={0.75}
                  mt={1}
                >
                  <Chip
                    icon={<ArrowUpIcon sx={{ fontSize: "13px !important" }} />}
                    label={item.change}
                    size="small"
                    sx={{
                      height: 23,
                      bgcolor: "#e8faf3",
                      color: "#10a675",
                      fontWeight: 700,
                      fontSize: 11,
                      "& .MuiChip-icon": {
                        color: "#10a675",
                      },
                    }}
                  />

                  <Typography fontSize={11} color="#a0a6b5">
                    {item.subtitle}
                  </Typography>
                </Stack>
              </CardContent>
            </Card>
          );
        })}
      </Box>

      {/* Main Content */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            md: "minmax(0, 1.9fr) minmax(280px, 1fr)",
          },
          gap: 2.5,
          alignItems: "stretch",
        }}
      >
        {/* Revenue Chart */}
        <Card sx={cardStyle}>
          <CardContent sx={{ p: { xs: 2, sm: 3 }, "&:last-child": { pb: 3 } }}>
            <Stack
              direction={{ xs: "column", sm: "row" }}
              justifyContent="space-between"
              alignItems={{ xs: "flex-start", sm: "center" }}
              spacing={2}
              mb={3}
            >
              <Box>
                <Typography fontSize={17} fontWeight={750}>
                  Revenue Overview
                </Typography>

                <Typography fontSize={12} color="#9aa0b1" mt={0.5}>
                  Monthly revenue performance
                </Typography>
              </Box>

              <Select
                defaultValue="This year"
                size="small"
                sx={{
                  height: 36,
                  minWidth: 115,
                  borderRadius: "10px",
                  fontSize: 12,
                  color: "#697187",
                  bgcolor: "#fafbfe",
                  "& fieldset": {
                    borderColor: "#edf0f5",
                  },
                }}
              >
                <MenuItem value="This year">This year</MenuItem>
                <MenuItem value="Last year">Last year</MenuItem>
              </Select>
            </Stack>

            {/* Chart */}
            <Box
              sx={{
                position: "relative",
                height: 230,
                display: "flex",
                alignItems: "flex-end",
                justifyContent: "space-between",
                gap: { xs: 0.75, sm: 1.5 },
                px: 0.5,
                backgroundImage:
                  "repeating-linear-gradient(to bottom, transparent 0px, transparent 56px, #f1f2f7 57px)",
                borderBottom: "1px solid #edf0f5",
              }}
            >
              {chart.map((height, index) => (
                <Box
                  key={index}
                  sx={{
                    flex: 1,
                    minWidth: 0,
                    height: `${height}%`,
                    borderRadius: "8px 8px 2px 2px",
                    bgcolor: index === chart.length - 1 ? "#6366f1" : "#e6e8fb",
                    transition: "all 0.3s ease",
                    cursor: "pointer",
                    "&:hover": {
                      bgcolor: "#818cf8",
                      transform: "scaleY(1.03)",
                      transformOrigin: "bottom",
                    },
                  }}
                />
              ))}
            </Box>

            {/* Month Labels */}
            <Stack direction="row" justifyContent="space-between" pt={1.5}>
              {[
                "Jan",
                "Feb",
                "Mar",
                "Apr",
                "May",
                "Jun",
                "Jul",
                "Aug",
                "Sep",
                "Oct",
                "Nov",
                "Dec",
              ].map((month) => (
                <Typography
                  key={month}
                  fontSize={{ xs: 9, sm: 11 }}
                  color="#a0a6b5"
                  textAlign="center"
                  sx={{ flex: 1 }}
                >
                  {month}
                </Typography>
              ))}
            </Stack>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card sx={cardStyle}>
          <CardContent sx={{ p: 3, "&:last-child": { pb: 3 } }}>
            <Stack
              direction="row"
              justifyContent="space-between"
              alignItems="center"
              mb={2.5}
            >
              <Box>
                <Typography fontSize={17} fontWeight={750}>
                  Recent Activity
                </Typography>

                <Typography fontSize={12} color="#9aa0b1" mt={0.5}>
                  Latest updates
                </Typography>
              </Box>

              <Box
                sx={{
                  width: 32,
                  height: 32,
                  display: "grid",
                  placeItems: "center",
                  borderRadius: "9px",
                  bgcolor: "#f7f8fc",
                  color: "#8b92a5",
                  cursor: "pointer",
                }}
              >
                <MoreIcon fontSize="small" />
              </Box>
            </Stack>

            {activities.map((activity, index) => (
              <Box key={activity.title}>
                <Stack
                  direction="row"
                  alignItems="center"
                  spacing={1.5}
                  py={1.75}
                >
                  <Box
                    sx={{
                      width: 38,
                      height: 38,
                      minWidth: 38,
                      borderRadius: "12px",
                      bgcolor: activity.bg,
                      color: activity.color,
                      display: "grid",
                      placeItems: "center",
                      fontSize: 14,
                      fontWeight: 800,
                    }}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </Box>

                  <Box flex={1} minWidth={0}>
                    <Typography fontSize={13} fontWeight={650}>
                      {activity.title}
                    </Typography>

                    <Typography fontSize={11} color="#a0a6b5" mt={0.5}>
                      {activity.time}
                    </Typography>
                  </Box>
                </Stack>

                {index !== activities.length - 1 && (
                  <Divider sx={{ borderColor: "#f0f1f5" }} />
                )}
              </Box>
            ))}

            <Button
              fullWidth
              sx={{
                mt: 2,
                py: 1,
                borderRadius: "10px",
                bgcolor: "#f5f6ff",
                color: "#6366f1",
                fontWeight: 700,
                fontSize: 12,
                textTransform: "none",
                "&:hover": {
                  bgcolor: "#eef0ff",
                },
              }}
            >
              View all activity
            </Button>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
};

export default Dashboard;
