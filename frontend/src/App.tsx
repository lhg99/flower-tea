import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from 'styled-components';
import GlobalStyle, { theme } from './assets/styles/GlobalStyle';
import ProductListPage from './pages/ProductListPage';
import LoginPage from './pages/LoginPage';
import SignUpPage from './pages/SignUpPage';
import CartPage from './pages/CartPage';
import PaymentResultPage from './pages/PaymentResultPage';
import { useAuthentication } from './hooks/useAuthentication';

import { ToastProvider } from './components/common/Toast';
import ProfilePage from './pages/ProfilePage';
import { Loader2 } from 'lucide-react';
import styled from 'styled-components';

const LoadingScreen = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100vh;
  gap: 16px;
  color: ${theme.colors.textLight};
`;

const SpinningLoader = styled(Loader2)`
  animation: spin 1s linear infinite;
  @keyframes spin {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }
`;

function App() {
  const { loading } = useAuthentication();

  if (loading) {
    return (
      <ThemeProvider theme={theme}>
        <LoadingScreen>
          <SpinningLoader size={48} />
          <p>꽃차원을 불러오고 있습니다...</p>
        </LoadingScreen>
      </ThemeProvider>
    );
  }

  return (
    <ThemeProvider theme={theme}>
      <ToastProvider>
        <GlobalStyle />
        <Router>
          <Routes>
            <Route path="/" element={<ProductListPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignUpPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/payment/success" element={<PaymentResultPage status="success" />} />
            <Route path="/payment/fail" element={<PaymentResultPage status="fail" />} />
            <Route path="/payment/cancel" element={<PaymentResultPage status="cancel" />} />
          </Routes>
        </Router>
      </ToastProvider>
    </ThemeProvider>
  );
}

export default App;
