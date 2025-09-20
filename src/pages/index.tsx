"use client";

import Home from "@/components/Home";
import Layout from "@/components/Layout";
import Head from "next/head";

export default function Dashboard() {
  return (
    <>
    <Head>
      <title>Taskly | Task Management System</title>
    </Head>
    
    <Layout>
      <Home />
    </Layout>
    </>
  );
}
