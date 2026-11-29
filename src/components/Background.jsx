import House from "./House";
import Walking from "./walk/Walking.jsx";
import Sun from "./Sun";
import Clouds from "./Clouds";
import Flag from "./Flag";
import Trees from "./Trees";
import Mountains from "./Mountains";
import Car from "./Car";
import GarageDoor from "./GarageDoor";
import Garage from "./Garage";
import Sky from "./Sky";

function Background() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="1920"
      height="1080"
      viewBox="0 0 1920 1080"
    >
      <defs>
        {/*
          SVG filter (not CSS filter) so darkness works on Chrome iOS / WebKit.
          filterUnits + explicit region avoid Safari's clipped filter-box bug.
        */}
        <filter
          id="scene-brightness"
          x="0"
          y="0"
          width="1920"
          height="1080"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feComponentTransfer>
            <feFuncR id="brightness-r" type="linear" slope="0.1" />
            <feFuncG id="brightness-g" type="linear" slope="0.1" />
            <feFuncB id="brightness-b" type="linear" slope="0.1" />
            <feFuncA type="linear" slope="1" />
          </feComponentTransfer>
        </filter>
      </defs>

      <Sky loading="lazy" />
      <Sun loading="lazy" />
      <Clouds loading="lazy" />

      <g id="ground" filter="url(#scene-brightness)">
        <Mountains loading="lazy" />
        <Trees loading="lazy" />
        <Walking loading="lazy" />
        <House loading="lazy" />
        <Flag loading="lazy" />
        <Garage loading="lazy" />
        <GarageDoor loading="lazy" />
        <Car loading="lazy" />
      </g>
    </svg>
  );
}

export default Background;
