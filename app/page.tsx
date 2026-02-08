'use client';

import CssBaseline from '@mui/material/CssBaseline';
import Divider from '@mui/material/Divider';
import Pricing from './components/Pricing';
import Features from './components/Features';
import AppAppBar from './components/AppAppBar';
import FAQ from './components/FAQ';
import LogoCollection from './components/LogoCollection';
import Comparision from './components/Comparision';
import Footer from './components/Footer';

export default function Home(props: { disableCustomTheme?: boolean }) {
  return (
    <>
      <CssBaseline enableColorScheme />

      <AppAppBar />
      <div>
        <Pricing />
        <Divider />

        <Features />
        <Divider />
        <Comparision />

        <FAQ />
        <Divider />

        <LogoCollection />

        <Footer />
      </div>
      </>
  );
}