// Tips collected from outside sources (videos, articles, forum posts).
// To add a source: copy one object below, newest first, and fill it in, including "credit".
// Keep "gist" in our own words and link to the original; don't paste the creator's text or upload their media.
window.SOURCES = [
  {
    id: "nexuslabs-brim-ears",
    title: "Brim ears: stop corners lifting without a full brim",
    creator: "NexusLabs3d",
    platform: "Facebook reel, in English",
    credit: "Animation and explanation by NexusLabs3d. All rights in the original video belong to the creator; this is our own summary.",
    url: "https://www.facebook.com/share/r/1CkmLBvBnu/",
    added: "2026-12-24",
    topic: "Adhesion and warping",
    setup: "Any FDM printer; shown with a Bambu-style slicer",
    gist: "Explains why the corners of a print lift even after a perfect first layer, and fixes it with brim ears: small round tabs added only at the corners, instead of a brim all the way around.",
    points: [
      { name: "Why corners lift", why: "As layers cool, the plastic shrinks and pulls inward. The first layer is stuck to the plate, so the pull fights its grip." },
      { name: "Why corners first", why: "A corner has the least contact area and takes the most stress. Where the pull beats the grip, the corner peels up." },
      { name: "Brim ear", why: "A small round tab on the first layer only, placed at the corner. It adds contact area exactly where the part needs grip." },
      { name: "Ear vs full brim", why: "In the video's example a full brim adds about 175 mm of filament, one ear about 12 mm. There's also just one small tab to snip off, not a whole outline to clean up." },
      { name: "In the slicer", why: "In Bambu Studio, use the Brim Ears tool (or brim type Mouse ear) and click to place an ear on each sharp corner." }
    ],
    caution: "Ears help sharp corners on boxy parts. For warp-prone materials like ABS and ASA, a full brim and a closed enclosure may still be needed."
  },
  {
    id: "hugo-lopes-support-settings",
    title: "Support settings for clean undersides",
    creator: "Hugo Lopes 3D",
    platform: "Facebook video, in Portuguese",
    credit: "Video, settings and demonstration by Hugo Lopes 3D. All rights in the original video belong to the creator; this is our own summary.",
    url: "https://www.facebook.com/share/v/1UYxbQMDvs/",
    added: "2026-12-24",
    topic: "Supports",
    setup: "Bambu Lab H2C, Bambu Studio, 0.2 mm layers",
    gist: "Shows the four support settings he changed in Bambu Studio to get a smooth, clean surface where the support touches the part, demonstrated on a printed face planter with a steep chin and nose overhang. The idea: make the support's top (the interface) a solid, dense mat sitting just under one layer away from the part, and keep it a little further off the part's side walls.",
    settings: [
      { name: "Top interface layers", from: "3", to: "5",
        why: "The interface is the densest part of the support, the bit the part rests on. With 1 layer it is a thin mat; 4–5 layers give a flatter, smoother bed for the underside." },
      { name: "Top Z distance", from: "0.2 mm", to: "0.16 mm",
        why: "The vertical gap between the support and the part. Closer holds the part better and leaves a cleaner surface; further makes the support pop off more easily. Use about one layer height as the reference." },
      { name: "Top interface spacing", from: "0.5 mm", to: "0 mm",
        why: "0.5 mm leaves gaps between interface lines, like a grill, and the part sags into them and shows the marks. 0 mm makes a solid carpet, so the underside prints flat." },
      { name: "Support/object XY distance", from: "0.35 mm", to: "0.6 mm",
        why: "The sideways gap between support and the part's walls. Supports touching the walls fuse to them and leave marks; 0.6 mm keeps them clear." }
    ],
    caution: "Tighter, denser interfaces can be harder to remove, and these values are for his printer and filament. Change them on one test print first. Other values visible in his profile: initial layer density 90%, bottom Z distance 0.2 mm, support/object first layer gap 0.2 mm, independent support layer height on."
  }
];
