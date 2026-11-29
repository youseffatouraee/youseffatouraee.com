import ViewsAndTexts from "./ViewsAndTexts";
import Timeline from "./Timeline";
import Camera from "./Camera";
import { useEffect } from "react";
import Animate from "./Animate";
export const useRender = (pageRef, isMobile, width, height, texts) => {
  const viewsAndTexts = ViewsAndTexts(isMobile, width, height, texts);
  const camera = new Camera(pageRef);
  const animate = new Animate(isMobile);
  const timeline = new Timeline(viewsAndTexts, camera, animate);
  const syncScrollHeight = () => {
    const container = document.querySelector(".container");
    if (!container) return;
    // Max scrollY ≈ container height - viewport, so add viewport to reach timeline end
    container.style.height = `${timeline.getDuration() + window.innerHeight}px`;
  };
  const handleScroll = () => {
    // Update the scrollY state when the user scrolls
    requestAnimationFrame(() => timeline.play(window.scrollY));
  };
  useEffect(() => {
    syncScrollHeight();
    // Init the page
    timeline.play(0);
    // Add the scroll event listener when the component mounts
    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", syncScrollHeight);
    return () => {
      // Clean up the event listener when the component unmounts
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", syncScrollHeight);
    };
  }, []);
};
export default useRender;
