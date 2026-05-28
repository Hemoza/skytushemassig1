import { AnimatePresence } from 'framer-motion';
import MainLayout from './layouts/MainLayout.jsx';
import Home from './pages/Home.jsx';
import Loader from './components/Loader.jsx';
import usePageLoading from './hooks/usePageLoading.js';
import useTheme from './hooks/useTheme.js';

export default function App() {
  const isLoading = usePageLoading();
  useTheme();

  return (
    <AnimatePresence mode="wait">
      {isLoading ? <Loader key="loader" /> : <MainLayout key="site"><Home /></MainLayout>}
    </AnimatePresence>
  );
}
