import { Route, Routes } from 'react-router';
import Navbar from './components/Navbar';
import ApiMethodsPage from './pages/ApiMethodsPage';
import CoursesPage from './pages/CoursesPage';
import HomePage from './pages/HomePage';

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/courses" element={<CoursesPage />} />
        <Route path="/api-methods" element={<ApiMethodsPage />} />
      </Routes>
    </>
  );
}

export default App;
