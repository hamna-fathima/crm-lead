import AppRoutes from "./routes/AppRoutes";
import { NotificationProvider } from "./context/NotificationContext";
import { LeadsProvider } from "./context/LeadsContext";

const App = () => {
  return (
    <NotificationProvider>
      <LeadsProvider>
        <AppRoutes />
      </LeadsProvider>
    </NotificationProvider>
  );
};

export default App;
