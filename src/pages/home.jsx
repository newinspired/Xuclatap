

import Header from "../components/header.jsx";
import "../style/home.scss";

import confreriesImg from "../assets/les-confreries.jpg";

function Home() {
  return (
    <>
      <Header/>

      <div className="container-first-section">
        <img src={confreriesImg} alt="Membres de confréries en grand apparat" />
      </div>
    </>
  );
}

export default Home;
