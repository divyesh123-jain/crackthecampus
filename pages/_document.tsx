import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="en" className="">
      <Head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />

        <meta
          name="description"
          content="CrackTheCampus — India's #1 placement preparation platform. Master aptitude, coding, and interviews with 10,000+ practice problems, AI mock interviews, and expert mentorship."
        />
        <meta name="keywords" content="placement preparation, campus placement, aptitude test, coding interview, mock interview, TCS NQT, Infosys, Wipro, placement training" />
        <meta name="author" content="CrackTheCampus" />

        <meta property="og:title" content="CrackTheCampus — Crack Your Dream Campus Placement" />
        <meta property="og:description" content="The all-in-one platform for placement success. Join 50,000+ students preparing with AI-powered tools." />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="CrackTheCampus" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="CrackTheCampus — Crack Your Dream Campus Placement" />
        <meta name="twitter:description" content="The all-in-one platform for placement success. Join 50,000+ students." />

        <meta name="theme-color" content="#6366f1" />
      </Head>
      <body className="antialiased">
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
