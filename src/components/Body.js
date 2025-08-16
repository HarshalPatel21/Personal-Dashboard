import { Box } from "@mui/material";
import WidgetToDoList from "./widgetToDoList";
import WidgetWeather from "./widgetWeather";

export default function Body() {
  return (
    <Box
      sx={{
        backgroundColor: "white",
      }}
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: "row",
        }}
      >
        <WidgetToDoList />
        <WidgetWeather />
      </Box>
    </Box>
  );
}
