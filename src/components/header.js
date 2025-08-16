import { AppBar, Box, IconButton, Toolbar, Typography } from "@mui/material";
import * as React from "react";

export default function Header() {
  return (
    <AppBar
      position="fixed"
      sx={{
        zIndex: 10,
        backgroundColor: "#212121",
        boxShadow: "none",
      }}
    >
      <Toolbar>
        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          Personal Dashboard
        </Typography>

        <IconButton sx={{ p: 0 }}>
          <Box
            sx={{
              height: "30px",
              width: "30px",
              borderRadius: "15px",
              backgroundColor: "blue",
            }}
          />
        </IconButton>
      </Toolbar>
    </AppBar>
  );
}
