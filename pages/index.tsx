import Head from "next/head";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Statistics from "@/components/Statistics";
import Testimonials from "@/components/Testimonials";
import Companies from "@/components/Companies";
import Courses from "@/components/Courses";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Head>
        <title>CrackTheCampus — Crack Your Dream Campus Placement</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <Navbar />

      <main id="main-content" role="main">
        <Hero />
        <Features />
        <Statistics />
        <Testimonials />
        <Companies />
        <Courses />
      </main>

      <Footer />
    </>
  );
}
