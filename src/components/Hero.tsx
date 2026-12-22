import { MapPin, Download, ArrowDown } from "lucide-react";
import { Portrait } from "./Portrait";
export const Hero = () => (
  <section id="Home" className="wrap hero">
    <div>
      <small>
        <MapPin /> Faridpur, Bangladesh
      </small>
      <h1>
        <b>
          <i>Mohammad</i>
        </b>{" "}
        <b>
          <i>Zobayer</i>
        </b>{" "}
        <b>
          <i>
            Ahmed<span>.</span>
          </i>
        </b>
      </h1>
      <h3>Administration &amp; Marketing Professional</h3>
      <p>
        Six years in co-operative management, with a master’s degree in Library
        and Information Science.
      </p>
      <div className="flex flex-wrap gap-3">
        <a className="btn" download href="./Mohammad-Zobayer-Ahmed-Professional-CV.pdf">
          <Download />
          Download CV
        </a>
        <a className="btn outlineBtn" href="#About">
          About me <ArrowDown />
        </a>
      </div>
    </div>
    <Portrait />
  </section>
);
