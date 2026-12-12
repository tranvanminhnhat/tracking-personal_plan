import React from "react";
import ReactDOM from "react-dom/client";
import { CssBaseline, ThemeProvider, createTheme } from "@mui/material";
import App from "./App";
import "./style.css";
const theme = createTheme({ palette: { mode: "light", primary: { main: "#466956" }, secondary: { main: "#d17a42" }, background: { default: "#f7f7f2", paper: "#fff" } }, typography: { fontFamily: '"Segoe UI", "Noto Sans", sans-serif', h1: { fontSize: "2.4rem", fontWeight: 650, letterSpacing: "-.04em" }, h2: { fontSize: "1.6rem", fontWeight: 650 } }, shape: { borderRadius: 14 } });
ReactDOM.createRoot(document.getElementById("root")!).render(<React.StrictMode><ThemeProvider theme={theme}><CssBaseline/><App/></ThemeProvider></React.StrictMode>);
