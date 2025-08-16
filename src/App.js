import "./App.css";
import Body from "./components/Body";
import Header from "./components/header";
import { Box } from "@mui/material";

function App() {
  return (
    <>
      <Header />
      <Box
        component="main"
        sx={{
          mt: "64px",
          p: 3,
          height: "calc(100vh-64px)",
          overflow: "auto",
        }}
      >
        <Body />
      </Box>
    </>
  );
}

export default App;
