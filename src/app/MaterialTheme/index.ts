import { createTheme } from "@mui/material/styles";
import shadow from "./shadow";
import typography from "./typography";

/**
 * PERFUME SHOP THEME (black and white; change the colours below)

 */
const espresso = "#280B0F"; // ink (Italian Roast)
const cream = "#F4EFE7"; // page background
const creamDeep = "#E7DDCE"; // light grey
const paper = "#ffffff"; // cards
const paprika = "#361319"; // main buttons (Tamarind)
const paprikaDark = "#6D3A3C"; // hover (Rubine)

const light = {
  palette: {
    type: "light",
    background: {
      default: cream,
      paper: paper,
    },
    primary: {
      contrastText: cream,
      main: paprika,
      dark: paprikaDark,
    },
    secondary: {
      contrastText: espresso,
      main: creamDeep,
    },
    text: {
      primary: espresso,
      secondary: "#7B694E",
      dark: espresso,
    },
  },
  components: {
    MuiContainer: {
      styleOverrides: {
        root: {
          height: "100%",
        },
      },
    },
    MuiCssBaseline: {
      styleOverrides: {
        html: { height: "100%" },
        body: { background: cream, height: "100%", minHeight: "100%" },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: "uppercase",
          fontWeight: 400,
          fontSize: 13,
          letterSpacing: "0.16em",
          borderRadius: 0,
          padding: "8px 22px",
          boxShadow: "none",
          transition: "all 0.25s ease",
          "&:hover": { boxShadow: "none" },
        },
        containedPrimary: {
          boxShadow: "none",
          "&:hover": { backgroundColor: paprikaDark, boxShadow: "none" },
        },
        containedSecondary: {
          "&:hover": { backgroundColor: "#DDD1BF" },
        },
      },
    },
    MuiFab: {
      styleOverrides: {
        root: { textTransform: "none", fontWeight: 700, boxShadow: "none" },
      },
    },
    MuiTabs: {
      styleOverrides: {
        indicator: {
          height: 3,
          borderRadius: 0,
          backgroundColor: paprika,
        },
      },
    },
    MuiTab: {
      styleOverrides: {
        root: {
          fontWeight: 700,
          letterSpacing: "0.08em",
          color: "#3B1319",
          "&.Mui-selected": { color: paprika },
        },
      },
    },
    MuiMenu: {
      styleOverrides: {
        paper: {
          borderRadius: 2,
          backgroundColor: paper,
          border: "1px solid rgba(40, 11, 15, 0.1)",
        },
      },
    },
    MuiMenuItem: {
      styleOverrides: {
        root: {
          fontWeight: 600,
          borderRadius: 0,
          margin: "2px 6px",
          "&:hover": { backgroundColor: "rgba(40, 11, 15, 0.1)" },
        },
      },
    },
    MuiAccordion: {
      styleOverrides: {
        root: {
          marginBottom: 14,
          borderRadius: 0,
          backgroundColor: paper,
          border: "1px solid rgba(40, 11, 15, 0.1)",
          boxShadow: "none",
          "&:before": { display: "none" },
          "&:first-of-type": { borderRadius: 16 },
          "&:last-of-type": { borderRadius: 16 },
          "&.Mui-expanded": { margin: "0 0 14px" },
        },
      },
    },
    MuiAccordionSummary: {
      styleOverrides: {
        root: { padding: "4px 22px", fontWeight: 600 },
        expandIconWrapper: { color: paprika },
      },
    },
    MuiPaginationItem: {
      styleOverrides: {
        root: {
          fontWeight: 700,
          color: espresso,
          "&.Mui-selected": {
            backgroundColor: espresso,
            color: cream,
            "&:hover": { backgroundColor: "#3B1319" },
          },
        },
      },
    },
    MuiBadge: {
      styleOverrides: {
        colorSecondary: { backgroundColor: paprika, color: cream },
      },
    },
    MuiRating: {
      styleOverrides: {
        iconFilled: { color: paprika },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: { borderRadius: 0, backgroundColor: "#ffffff" },
      },
    },
  },
  shadow,
  typography,
};

// A custom theme for this app
let theme = createTheme(light as any);
theme = createTheme(theme, {
  components: {
    MuiContainer: {
      styleOverrides: {
        maxWidthLg: {
          [theme.breakpoints.up("lg")]: {
            maxWidth: "1300px",
          },
        },
      },
    },
  },
});

export default theme;
