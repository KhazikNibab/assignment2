import NavbarEx from "../component/Navbar";
import CardWithImage from "../component/CardWithImage";

const Home = () => {
  // Access your Vite env var (must be prefixed with VITE_)
  const API_KEY = import.meta.env.VITE_API_KEY;

  return (
    <>
      <NavbarEx />
      <CardWithImage />
    </>
  );
};

export default Home;
