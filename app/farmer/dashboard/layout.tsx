import Header from "@/components/farmer/Header";
import Navbar from "@/components/farmer/Navbar";


 function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Header />
      <Navbar />
      {children}
    </>
  );
}
export default Layout;
