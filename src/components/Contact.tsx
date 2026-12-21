import { Mail, Phone, ArrowUp } from "lucide-react";
import { email } from "../data/profile";
export const Contact = () => (
  <footer id="Contact">
    <div className="wrap row">
      <h2>Get in touch</h2>
      <div className="grid gap-5">
        <a href={"mailto:" + email}>
          <Mail />
          {email}
        </a>
        <a href="tel:+8801783466813">
          <Phone />
          +880 1783 466813
        </a>
        <a href="#Home">
          <ArrowUp />
          Back to top
        </a>
      </div>
    </div>
  </footer>
);
