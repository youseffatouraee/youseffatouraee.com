class Timeline {
  constructor(viewsAndTexts, camera, animate) {
    this.viewsAndTexts = viewsAndTexts;
    this.camera = camera;
    this.animate = animate;
    this.isMobile = animate.isMobile;
    this.initialTime = 0;
    this.timeRanges = [
      // 1. SCROLL INSTRUCTIONS
      {
        time: this.calculateRange(0),
        actions: [
          { method: "camera.show", args: [viewsAndTexts.general.view] },
          {
            method: "animate.doubleCheck",
            args: [
              {
                door: false,
                walk: false,
                day: false,
                instruction: true,
                poker: true,
              },
            ],
          },
        ],
      },
      // 2. Day animation
      {
        time: this.calculateRange(200),
        actions: [
          {
            method: "animate.dayAndNight",
            args: [],
          },
          {
            method: "animate.doubleCheck",
            args: [
              {
                door: false,
                instruction: false,
                walk: false
              },
            ],
          },
        ]
      },
      // 3. CAR ANIMATION — camera follows the car (mobile only; desktop driveEnd === general)
      {
        time: this.calculateRange(100),
        actions: [
          {
            method: "camera.move",
            args: [viewsAndTexts.general.view, viewsAndTexts.driveEnd.view],
          },
          {
            method: "animate.drive",
            args: [],
          },
          {
            method: "animate.doubleCheck",
            args: [{ door: false, walk: false, instruction: false }],
          },
        ],
      },
      // 4. WALKING ANIMATIONS — keep following horizontally toward the house
      {
        time: this.calculateRange(200),
        actions: [
          {
            method: "camera.move",
            args: [viewsAndTexts.driveEnd.view, viewsAndTexts.walking.view],
          },
          {
            method: "animate.walk",
            args: [],
          },
          {
            method: "animate.doubleCheck",
            args: [{ day: true }],
          },
        ],
      },
      // 5. GARAGE DOOR ANIMATIONS — settle on the garage doors
      {
        time: this.calculateRange(200),
        actions: [
          {
            method: "camera.move",
            args: [viewsAndTexts.walking.view, viewsAndTexts.door.view],
          },
          {
            method: "animate.door",
            args: [],
          },
          {
            method: "animate.doubleCheck",
            args: [{ walk: false, drive: true }],
          },
        ],
      },
      // 6. INTRODUCTION ANIMATIONS
      {
        time: this.calculateRange(200),
        actions: [
          {
            method: "camera.zoom",
            args: [viewsAndTexts.door.view, viewsAndTexts.laptop.view],
          },
          {
            method: "animate.doubleCheck",
            args: [{ instruction: false, poker: true, door: true }],
          },
        ],
      },
      {
        // Camera still on face — shorter hold on mobile
        time: this.calculateRange(this.isMobile ? 60 : 100),
        actions: [
          {
            method: "animate.write",
            args: [viewsAndTexts.laptop.text[0]],
          },
          {
            method: "animate.face",
            args: [],
          },
          {
            method: "camera.show",
            args: [viewsAndTexts.laptop.view],
          },
        ],
      },
      // 7. DEGREE ANIMATIONS
      {
        // Mobile: face-hold part 1 → "Software Engineer..." (camera still)
        time: this.calculateRange(this.isMobile ? 100 : 200),
        actions: [
          {
            method: "animate.write",
            args: [viewsAndTexts.laptop.text[1]],
          },
          this.isMobile
            ? {
                method: "camera.show",
                args: [viewsAndTexts.laptop.view],
              }
            : {
                method: "camera.move",
                args: [viewsAndTexts.laptop.view, viewsAndTexts.library.view],
              },
        ],
      },
      {
        // Mobile: face-hold part 2 → "I build..." (camera still)
        // Desktop: pull back toward finale while this line shows (trees move with zoom)
        time: this.calculateRange(this.isMobile ? 100 : 200),
        actions: [
          {
            method: "animate.write",
            args: [viewsAndTexts.certificate.text[0]],
          },
          this.isMobile
            ? {
                method: "camera.show",
                args: [viewsAndTexts.laptop.view],
              }
            : {
                method: "camera.zoom",
                args: [viewsAndTexts.library.view, viewsAndTexts.finale.view],
              },
          ...(this.isMobile
            ? []
            : [
                {
                  method: "animate.trees",
                  args: [],
                },
              ]),
        ],
      },
      // 9. GARAGE HOBBIES ANIMATIONS
      {
        time: this.calculateRange(200),
        actions: [
          {
            method: "animate.write",
            args: [viewsAndTexts.garageHobbies.text[0]],
          },
          this.isMobile
            ? {
                // Mobile: first half of zoom-out during "flipping cars..."
                method: "camera.zoom",
                args: [viewsAndTexts.laptop.view, viewsAndTexts.finaleMid.view],
              }
            : {
                method: "camera.show",
                args: [viewsAndTexts.finale.view],
              },
          ...(this.isMobile
            ? [
                {
                  // Trees track the full zoom: 0→50% in this half
                  method: "animate.trees",
                  args: [0, 0.5],
                },
              ]
            : []),
          {
            method: "animate.doubleCheck",
            args: [
              {
                door: true,
                walk: false,
                day: true,
                ...(this.isMobile ? {} : { trees: true }),
              },
            ],
          },
        ],
      },
      // 10. OUTDOOR HOBBIES ANIMATIONS
      {
        time: this.calculateRange(200),
        actions: [
          this.isMobile
            ? {
                // Mobile: second half of zoom-out during "I cherish nature"
                method: "camera.zoom",
                args: [viewsAndTexts.finaleMid.view, viewsAndTexts.finale.view],
              }
            : {
                method: "camera.show",
                args: [viewsAndTexts.finale.view],
              },
          ...(this.isMobile
            ? [
                {
                  // Trees track the full zoom: 50%→100% in this half
                  method: "animate.trees",
                  args: [0.5, 1],
                },
              ]
            : []),
          {
            method: "animate.write",
            args: [viewsAndTexts.woods.text[0]],
          },
          {
            method: "animate.doubleCheck",
            args: [
              {
                door: true,
                walk: false,
                drive: true,
                ...(this.isMobile ? {} : { trees: true }),
              },
            ],
          },
        ],
      },
      {
        time: this.calculateRange(this.isMobile ? 50 : 80),
        actions: [
          {
            method: "camera.show",
            args: [viewsAndTexts.finale.view],
          },
          {
            method: "animate.flag",
            args: [],
          },
          {
            method: "animate.write",
            args: [viewsAndTexts.mountain.text[0]],
          },
          {
            method: "animate.doubleCheck",
            args: [
              {
                door: true,
                walk: false,
                drive: true,
                day: true,
                trees: true,
                instruction: false,
                poker: false,
              },
            ],
          },
        ],
      },
      // 11. SUNSET TO BLACKNESS
      {
        time: this.calculateRange(200),
        actions: [
          {
            method: "camera.show",
            args: [viewsAndTexts.finale.view],
          },
          {
            method: "animate.sunsetAndDusk",
            args: [],
          },
          {
            method: "animate.write",
            args: [viewsAndTexts.mountain.text[0]],
          },
          {
            method: "animate.doubleCheck",
            args: [
              {
                door: true,
                walk: false,
                drive: true,
                trees: true,
                instruction: false,
                poker: false,
              },
            ],
          },
        ],
      },
      // 12. GARAGE DOOR CLOSES AFTER SUNSET
      {
        time: this.calculateRange(150),
        actions: [
          {
            method: "camera.show",
            args: [viewsAndTexts.finale.view],
          },
          {
            method: "animate.closeDoor",
            args: [],
          },
          {
            method: "animate.write",
            args: [""],
          },
          {
            method: "animate.doubleCheck",
            args: [
              {
                walk: false,
                drive: true,
                day: false,
                trees: true,
                instruction: false,
                poker: false,
              },
            ],
          },
        ],
      },
      // 13. THANK YOU AFTER DOOR CLOSES
      {
        time: this.calculateRange(100),
        actions: [
          {
            method: "camera.show",
            args: [viewsAndTexts.finale.view],
          },
          {
            method: "animate.write",
            args: [viewsAndTexts.mountain.text[1], true],
          },
          {
            method: "animate.doubleCheck",
            args: [
              {
                door: false,
                walk: false,
                drive: true,
                day: false,
                trees: true,
                instruction: false,
                poker: false,
              },
            ],
          },
        ],
      },
    ];
  }
  calculateRange(amount = 0) {
    if (this.initialTime >= 0) {
      return {
        start: this.initialTime,
        end: (this.initialTime += amount),
      };
    } else {
      console.error("Start time is not >=0 !");
    }
  }
  getDuration() {
    return this.initialTime;
  }
  play(time) {
    let period;
    const matchedRange = this.timeRanges.find((range) => {
      if (typeof range.time === "object") {
        period = range.time;
        return time >= range.time.start && time <= range.time.end;
      } else {
        return console.error("The type of range is not valid!");
      }
    });
    if (matchedRange) {
      matchedRange.actions.forEach((action) => {
        const [object, method] = action.method.split(".");
        const targetObject = object === "animate" ? this.animate : this.camera;
        targetObject[method](
          this.calculateSteps(time, period.start, period.end).step,
          this.calculateSteps(time, period.start, period.end).maxStep,
          ...action.args
        );
      });
    } else {
      // Handle default case
      // Animation.scrollup();
    }
  }
  calculateSteps(time, start, end) {
    return {
      step: Math.abs(time - start),
      maxStep: Math.abs(end - start),
    };
  }
}
export default Timeline;
