import { FaGithub, FaLinkedin } from "react-icons/fa";
import profile from "../assets/dravid.jpg";

function Home() {
  return (
    <section id="home">
      <div className="home-container">

        <img src={profile} alt="dravid.jpg" className="profile-img" />

        <h1>Dravid Kumar</h1>

        <p>Frontend Developer | React Learner</p>

        <div className="social-icons">

          <a
            href="www.linkedin.com/in/dravid-kumar-p"
            target="_blank"
          >
            <FaLinkedin />
          </a>

          <a
            href="https://github.com/dravidpandi/DRAVIDKUMAR_P-9C2B06970FC3181BF8348746A443DF72"
            target="_blank"
          >
            <FaGithub />
          </a>

        </div>

      </div>
    </section>
  );
}

export default Home;