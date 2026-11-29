const ViewsAndTexts = (isMobile, width, height, texts) => {
  // Mobile cameras are portrait and bottom-anchored to the scene floor
  // so the viewport looks up into the art instead of into empty black below.
  const mobileFloor = 1065;
  const mobileView = (x, viewWidth, viewHeight, bottom = mobileFloor) =>
    `${x} ${bottom - viewHeight} ${viewWidth} ${viewHeight}`;

  let viewsAndTexts = {
    laptop: {
      view: isMobile ? "1365 930 72 72" : "1390 910 72 72",
    },
    bachelor: {
      view: isMobile ? "1350 890 60 45" : "1350 890 60 35",
    },
    certificate: {
      view: isMobile ? "1314 890 60 45" : "1302 890 60 35",
    },
    skills: {
      view: isMobile ? "1319 915 80 65" : "1300 920 60 35",
    },
    library: {
      view: isMobile ? mobileView(1310, 175, 260) : "1295 864 200 120",
    },
    garageHobbies: {
      view: isMobile ? mobileView(1085, 300, 280) : "1062 850 200 180",
    },
    door: {
      // Garage-door zoom (after the full-height follow)
      view: isMobile ? mobileView(1085, 390, 620) : "1062 800 400 280",
    },
    general: {
      // Mobile: wider + less empty sky so the whole car can enter frame. Desktop unchanged.
      view: isMobile ? "0 200 680 880" : "0 0 1920 1080",
    },
    driveEnd: {
      // Stay behind the car (not on the nose) as it reaches the house. Desktop = no-op.
      view: isMobile ? "160 200 680 880" : "0 0 1920 1080",
    },
    finale: {
      // Mobile: 30% left of prior framing while zooming out on hobbies. Desktop unchanged.
      view: isMobile ? "496 0 980 1065" : "0 0 1920 1080",
    },
    // Garage fills the frame width — stop here before pulling back to general/finale
    garageWide: {
      view: isMobile ? mobileView(1055, 400, 620) : "1062 780 400 280",
    },
    // Legacy midpoint (kept for safety; hobbies zoom now uses garageWide)
    finaleMid: {
      view: isMobile ? "931 465 526 569" : "0 0 1920 1080",
    },
    walking: {
      // Follow the walker toward the garage with the same vertical framing
      view: isMobile ? "560 200 680 880" : "300 0 1620 1080",
    },
    woods: {
      view: isMobile ? "100 200 1200 840" : "100 200 1200 840",
    },
    mountain: {
      view: isMobile ? "496 0 980 1065" : "970 100 600 420",
    },
  };
  // add texts to viewsAndTexts
  Object.keys(viewsAndTexts).forEach(function (k) {
    viewsAndTexts = {
      ...viewsAndTexts,
      ...{
        [k]: {
          text: texts?.[k],
          view: viewsAndTexts[k]["view"],
        },
      },
    };
  });
  return viewsAndTexts;
};
export default ViewsAndTexts;
