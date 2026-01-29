import { createBrowserRouter } from 'react-router-dom';
import Layout from './layout';
import Home from '../pages/home';
import Services from '../pages/services';
import Portfolio from '../pages/portfolio';
import PortfolioDetail from '../pages/portfolio-detail';
import About from '../pages/about';
import Contact from '../pages/contact';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: 'services',
        element: <Services />,
      },
      {
        path: 'portfolio',
        element: <Portfolio />,
      },
      {
        path: 'portfolio/:slug',
        element: <PortfolioDetail />,
      },
      {
        path: 'about',
        element: <About />,
      },
      {
        path: 'contact',
        element: <Contact />,
      },
    ],
  },
]);
