import { BrowserRouter } from "react-router-dom";
import { CssBaseline, Container } from "@mui/material";
import { AppRoutes } from "./routes/AppRoutes";
import Navbar from "./components/Navbar";

function App() {
  return (
    <BrowserRouter>
      <CssBaseline />
      <Navbar />
      <Container sx={{ mt: 4 }}>
        <AppRoutes />
      </Container>
    </BrowserRouter>
  );
}

export default App;
