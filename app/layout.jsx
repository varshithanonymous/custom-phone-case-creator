import './globals.css';
import Navbar from '../components/Navbar';

export const metadata = {
  title: 'Phone Case Creator Website',
  description: 'Develop custom phone cases with our advanced e-commerce platform. Trends-driven, minimalist, and responsive design for 2025.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  );
}