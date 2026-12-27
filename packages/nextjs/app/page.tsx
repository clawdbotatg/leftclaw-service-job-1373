"use client";

import dynamic from "next/dynamic";

const GuestbookPage = dynamic(() => import("~~/components/GuestbookPage"), { ssr: false });

const Home = () => {
  return <GuestbookPage />;
};

export default Home;
