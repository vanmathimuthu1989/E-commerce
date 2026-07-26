import type { ReactNode } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";

type LayoutProps = {
  children: ReactNode;
};

function Layout({ children }: LayoutProps) {
  return (
    <>
      <Navbar />

      <div style={{ padding: "20px" }}>
        {children}
      </div>

      <Footer />
    </>
  );
}

export default Layout;