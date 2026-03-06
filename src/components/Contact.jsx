import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

function Contact() {
  return (
    <section id="contact" className="contact">

      <h2>Contact Me</h2>

      <p>If you want to work with me or have any questions, feel free to contact me.</p>

      <div className="contact-icons">

        <a href="dravidpandiii@gmail.com">
          <FaEnvelope />
        </a>

        <a href="www.linkedin.com/in/dravid-kumar-p" target="_blank">
          <FaLinkedin />
        </a>

        <a href="https://github.com/dravidpandi/DRAVIDKUMAR_P-9C2B06970FC3181BF8348746A443DF72" target="_blank">
          <FaGithub />
        </a>

      </div>

    </section>
  );
}

export default Contact;