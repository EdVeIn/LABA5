import React from "react";
import { NavLink } from 'react-router-dom';
import Drawer from "@mui/material/Drawer";
import Toolbar from "@mui/material/Toolbar";
import Divider from "@mui/material/Divider";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button"

const drawerWidth = 240;

export default function Menu() {
  return (
    <Drawer variant="permanent" anchor = "left" sx={{ width: drawerWidth, flexShrink: 0, "& .MuiDrawer-paper": { width: drawerWidth, boxSizing: "border-box",},}}>
      <Toolbar />
      <Typography variant="h3" sx={{ px: 2, pt: 1, color: "text.primary" }}>
        Меню
      </Typography>
      <Divider />
      <nav>
        <Button>
          <NavLink to="/" end>
            Главная
          </NavLink>
        </Button>
        
        <Divider />
        <Button>
          <NavLink to="/lab1">
            Считальник
          </NavLink>
        </Button>

        <Button>
          <NavLink to="/lab2">
            Лабораторная 2
          </NavLink>
        </Button>

        <Button>
          <NavLink to="/lab3">
            Лабораторная 3
          </NavLink>
        </Button>

        <Divider />
        <Button>
          <NavLink to="/about">
            О проекте
          </NavLink>
        </Button>

        <Divider />
        <Button>
          <NavLink to="/feedback">
            Отзывы
          </NavLink>
        </Button>
      </nav>
    </Drawer>
  );
}