import {
  Box,
  Button,
  IconButton,
  List,
  ListItem,
  ListItemText,
  TextField,
} from "@mui/material";
import * as React from "react";
import { useState } from "react";

export default function WidgetToDoList() {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState([]);

  const handleAddTodo = () => {
    if (inputValue.trim()) {
      setTodos([...todos, inputValue]);
      setInputValue("");
    }
  };

  const handleDeleteTodo = (index) => {
    const newTodos = todos.filter((_, i) => i !== index);
    setTodos(newTodos);
  };

  return (
    <Box
      sx={{
        minHeight: "200px",
        width: "300px",
        backgroundColor: "#212121",
        borderRadius: "5px",
        marginRight: "10px",
      }}
    >
      <Box sx={{ display: "flex", gap: 1, mb: 1, pt: 1, paddingX: 1 }}>
        <TextField
          fullWidth
          size="small"
          variant="outlined"
          placeholder="List..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyUp={(e) => e.key === "Enter" && handleAddTodo()}
          sx={{
            backgroundColor: "white",
            borderRadius: 2,
          }}
        />
        <Button
          variant="contained"
          color="secondary"
          onClick={handleAddTodo}
          sx={{ whiteSpace: "nowrap" }}
        >
          Add
        </Button>
      </Box>

      <List sx={{ overflow: "auto", flexGrow: 1, paddingX: 1 }}>
        {todos.map((todo, index) => (
          <ListItem
            key={index}
            secondaryAction={
              <IconButton
                edge="end"
                aria-label="delete"
                onClick={() => handleDeleteTodo(index)}
                color="error"
              >
                Del
              </IconButton>
            }
            sx={{
              backgroundColor: "white",
              borderRadius: 1,
              mb: 1,
            }}
          >
            <ListItemText primary={todo} sx={{ color: "black" }} />
          </ListItem>
        ))}
      </List>
    </Box>
  );
}
