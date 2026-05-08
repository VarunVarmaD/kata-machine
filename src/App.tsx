import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Today } from './components/Today';
import { Library } from './components/Library';
import { Session } from './components/Session';
import { Auth } from './components/Auth';
import { ProtectedRoute } from './components/ProtectedRoute';
import { useAuthStore } from './store/useAuthStore';
import { useEffect } from 'react';

function App() {
  const initializeAuth = useAuthStore(state => state.initialize);

  useEffect(() => {
    initializeAuth();
  }, [initializeAuth]);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/auth" element={<Auth />} />
        <Route element={<ProtectedRoute />}>
          <Route path="/" element={<Layout />}>
            <Route index element={<Today />} />
            <Route path="library" element={<Library />} />
            <Route path="session/:problemId" element={<Session />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
