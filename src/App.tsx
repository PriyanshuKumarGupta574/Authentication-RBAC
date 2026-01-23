import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import AppRoutes from "./routes/AppRoutes";
import { ThemeProvider, Box } from "@mui/material";
import { theme } from "./theme";

const App = () => {
  return (
    <ThemeProvider theme={theme}>
      {/* FULL PAGE LAYOUT */}
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <Navbar />

        {/* MAIN CONTENT */}
        <Box sx={{ flex: 1 }}>
          <AppRoutes />
        </Box>

        <Footer />
      </Box>
    </ThemeProvider>
  );
};

export default App;




// import Navbar from "./components/Navbar";
// import Footer from "./components/Footer";
// import AppRoutes from "./routes/AppRoutes";
// import { ThemeProvider } from "@mui/material";
// import { theme } from "./theme";

// const App = () => {
//   return (
//     <ThemeProvider theme={theme}>
//       <Navbar />
//       <AppRoutes />
//       <Footer />
//     </ThemeProvider>
//   );
// };

// export default App;
