import { Provider } from "react-redux";
import { store } from "./pages/redux/store";
import { RouterProvider } from "react-router";
import { router } from "./pages/router/router";
import { ThemeProvider } from "./components/contexts/ThemeContext";

function App() {
  return (
    <Provider store={store}>
      <ThemeProvider>
        <RouterProvider router={router} />
      </ThemeProvider>
    </Provider>
  );
}

export default App;
