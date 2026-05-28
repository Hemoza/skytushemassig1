import AnimatedCursor from '../components/AnimatedCursor.jsx';
import Footer from '../components/Footer.jsx';
import Navbar from '../components/Navbar.jsx';
import ScrollProgress from '../components/ScrollProgress.jsx';

export default function MainLayout({ children }) {
  return (
    <>
      <ScrollProgress />
      <AnimatedCursor />
      <Navbar />
      <main>{children}</main>
      <Footer />
    </>
  );
}
