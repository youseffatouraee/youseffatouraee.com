const ViewsAndTexts = (isMobile, width, height, texts) => {
  // Mobile cameras are portrait and bottom-anchored to the scene floor
  // so the viewport looks up into the art instead of into empty black below.
  const mobileFloor = 1065;
  const mobileView = (x, viewWidth, viewHeight, bottom = mobileFloor) =>
    `${x} ${bottom - viewHeight} ${viewWidth} ${viewHeight}`;

  let viewsAndTexts = {
    laptop: {
      view: isMobile ? "1395 930 72 72" : "1390 910 72 72",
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
      view: isMobile ? mobileView(1085, 390, 620) : "1062 800 400 280",
    },
    general: {
      view: isMobile ? mobileView(0, 500, 700) : "0 0 1920 1080",
    },
    walking: {
      view: isMobile ? mobileView(900, 500, 700) : "300 0 1620 1080",
    },
    woods: {
      view: isMobile ? mobileView(220, 560, 700) : "100 200 1200 840",
    },
    mountain: {
      view: isMobile ? mobileView(900, 520, 700) : "970 100 600 420",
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
