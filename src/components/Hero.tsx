import { motion, useReducedMotion } from "framer-motion";
import { MapPin, Download, ArrowDown } from "lucide-react";
import { Portrait } from "./Portrait";
export const Hero = () => (
  <section id="Home" className="wrap hero">
    <motion.div
      initial={useReducedMotion() ? false : { y: 15, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <small>
        <MapPin /> Faridpur, Bangladesh
      </small>
      <h1>
        Zobayer
        <br />
        Ahmed<span>.</span>
      </h1>
      <h3>Administration &amp; Marketing Professional</h3>
      <p>
        Six years in co-operative management, with a master’s degree in Library
        and Information Science.
      </p>
      <div className="flex flex-wrap gap-3">
        <a className="btn" download href="./Zobayer-Ahmed-CV.pdf">
          <Download />
          Download CV
        </a>
        <a className="btn outlineBtn" href="#About">
          About me <ArrowDown />
        </a>
      </div>
    </motion.div>
    <Portrait />
  </section>
);
