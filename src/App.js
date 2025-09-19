import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import SalesDashboard from './customerSales';
import Home from './home';
import { AppThemeProvider } from './theme/themeContext';
import TodoApp from './todoApp';
import ConsentPage from './concentPage';
import ProtectedRoute from './concentPage/protectiveWrapper';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/consent" element={<ConsentPage />} />
        <Route
          path="/page1"
          element={
            <ProtectedRoute>
            <AppThemeProvider app="page1">
              <SalesDashboard />
            </AppThemeProvider>
            </ProtectedRoute>
          }
        />
        <Route
          path="/page2"
          element={
            <ProtectedRoute>
            <AppThemeProvider app="page2">
              <TodoApp />
            </AppThemeProvider>
            </ProtectedRoute>
          }
        />
        <Route
          path="/home"
          element={
            <ProtectedRoute>
            <AppThemeProvider app="page1">
              <Home />
            </AppThemeProvider>
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<ConsentPage />} />
        
      </Routes>
    </Router>
  );
}

export default App;
