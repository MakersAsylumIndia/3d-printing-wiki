// Tips collected from outside sources (videos, articles, forum posts).
// To add a source: copy one object below, newest first, and fill it in, including "credit".
// Keep "gist" in our own words and link to the original; don't paste the creator's text or upload their media.
// Link to the team's "Suggest a tip" Google Form. Leave empty to hide the form button.
window.WIKI_CONFIG = { formUrl: "https://docs.google.com/forms/d/e/1FAIpQLSeC-oiUznLqVPOAATNhZqg7dxtcQGKOXy28jbQB_kc6U-TkFA/viewform" };

window.SOURCES = [
  {
    id: "flashforge-cut-and-stretch-resize",
    title: "Resize a model without stretching its details: cut, scale the middle, reassemble",
    creator: "Flashforge",
    platform: "Facebook reel",
    credit: "Flashforge (official account)",
    url: "https://www.facebook.com/share/r/1HTwCKyPbv/",
    added: "2026-12-31",
    topic: "Slicer settings",
    setup: "Shown in Flashforge's Orca-based slicer; Bambu Studio and Orca Slicer have the same Cut tool and an Assemble feature",
    gist: "Scaling a whole model to make it longer or wider also stretches its decorations and makes the walls thicker on one side. Instead, slice the model into pieces with the Cut tool, scale only a plain middle piece, then glue the pieces back together in the slicer. The detailed ends keep their shape and the walls stay the same thickness.",
    points: [
      "Plain Scale with Uniform scale off is fine for small changes, but larger stretches distort the model and thicken walls along the stretched axis.",
      "Pick a stretch of the model with no detail (a flat wall section). Use Cut (planar), position the cut plane there, keep both parts, and Perform cut.",
      "Make a second cut a little further along, so you have two detailed ends and a plain middle section.",
      "Select only the middle section, turn off Uniform scale and change its size on the one axis you want longer or shorter.",
      "Rejoin with the assembly tool in Face and face mode: click the end face of one part, then the matching face of the next, choose Center coincidence and set Parallel distance to 0. Pick the fixed part first so it stays in place. Repeat for the other side.",
      "Select all three parts and choose Assemble (right-click menu) so they print as one object. Done well, the seams don't show.",
      "Works for boxes, trays, organisers, vases and other prints with a plain section in the middle."
    ],
    caution: "Only cut through plain sections: a cut through a curve or pattern won't line up after scaling. Make sure the faces really touch (distance 0) and check the sliced preview for gaps before printing. Menu names differ a little between slicers and versions.",
  },
  {
    id: "raydiy-pcb-clips-generator",
    title: "Screwless PCB clips from a free browser generator",
    creator: "RAYDIY",
    platform: "Instagram reel and free web generator (generator page in German)",
    credit: "PCB clip generator and video by RAYDIY (raydiy.de). All rights in the original video belong to the creator; this is our own summary.",
    url: "https://www.instagram.com/reel/DfhjcFpI0xh/",
    added: "2026-12-31",
    topic: "Enclosures and mounting",
    setup: "Any FDM printer; creator recommends PETG",
    gist: "A free web generator by RAYDIY makes a matched pair of clips that hold a bare circuit board by its edges, so you don't need mounting holes or screws. You type in the board's size, download the clips plus a flat gluing template, glue the clips down where the board should sit, and press the board in. There's also an option to add a foot that snaps onto a standard TS35 DIN rail.",
    points: [
      { name: "What to measure", why: "Board width (short side), board length, and bare PCB thickness (usually 1.6 mm). Measure edge to edge." },
      { name: "Clearance below", why: "Set it to at least the height of the tallest part sticking out under the board; the generator won't go below 5 mm." },
      { name: "Tolerance allowance", why: "Extra room added to width, length and thickness to make up for printer inaccuracy (the creator's example is 0.4 mm). Too tight, raise it; too loose, lower it." },
      { name: "Support positions", why: "Shift the clips' resting ledges toward the centre if components on the board edge are in the way." },
      { name: "What you get", why: "A ZIP with the clip, its mirrored twin and a flat template that spaces them correctly for gluing." },
      { name: "Mounting", why: "The creator glues the clips with gel superglue. The DIN-rail foot has a clamp value you can tune in 0.05 mm steps if it won't snap on or is loose." }
    ],
    caution: "Do a quick test print with one clip pair before printing many; the right allowance depends on your printer. The generator page is in German and some of its product links are affiliate links. No licence is stated, so check before reusing or redistributing the generated files.",
    more: [
      { label: "RAYDIY PCB clip generator", url: "https://raydiy.de/pcb-clips" }
    ]
  },
  {
    id: "nexuslabs-bridge-counterbore-holes",
    title: "Bridge counterbore holes: no supports in your screw holes",
    creator: "NexusLabs3d",
    platform: "Instagram reel, in English",
    credit: "Animation and explanation by NexusLabs3d; the two support tips come from comments on the same post. All rights in the original video belong to the creator; this is our own summary.",
    url: "",
    added: "2026-12-30",
    topic: "Holes and supports",
    setup: "Bambu Studio or OrcaSlicer",
    gist: "When a part with counterbored screw holes prints face down, the narrow part of the hole starts in mid-air over the wide recess, so the first layers droop. This setting closes the hole with one thin sacrificial layer that you poke out afterwards, instead of filling the hole with supports.",
    points: [
      { name: "The problem", why: "The ring around the narrow hole has nothing under it, because the wide counterbore below is empty. The layer sags and the hole comes out messy." },
      { name: "The usual fix, and why it hurts", why: "Supports inside the hole hold the ring up, but the slicer won't place them for you, and digging them out of a small hole is slow and fiddly." },
      { name: "What the setting does", why: "The slicer bridges straight across the hole with one thin sheet, giving the next layers something flat to print on." },
      { name: "Turn it on", why: "Quality tab, then Bridge counterbore holes: change it from None to Sacrificial layer." },
      { name: "After printing", why: "Poke through the thin layer with a screwdriver or pick. The screw or nut drops right in." },
      { name: "Tip from the comments: different support material", why: "Print the support interface in a material that doesn't bond to the part, such as PETG under PLA or PLA under PETG, with the AMS. Commenters report the supports then come right off even at 0 to 0.08 mm top Z distance." }
    ],
    caution: "The sacrificial layer has to be cleared by hand on every hole, so check none are missed before assembly. The support-material tip needs a multi-material setup like the AMS and adds filament swaps to the print.",
    noLink: "We don't have a link to the original reel; search nexuslabs3d on Instagram."
  },
  {
    id: "nexuslabs-scarf-seam",
    title: "Scarf seam: make the Z-seam almost disappear",
    creator: "NexusLabs3d",
    platform: "Facebook reel, in English",
    credit: "Animation and explanation by NexusLabs3d. All rights in the original video belong to the creator; this is our own summary.",
    url: "",
    added: "2026-12-27",
    topic: "Seams and surface finish",
    setup: "Any FDM printer; setting shown in Bambu Studio",
    gist: "Explains where the ugly vertical line on round prints comes from and how the scarf seam setting hides it, using the same trick woodworkers use to join two boards so the joint barely shows.",
    points: [
      { name: "Where the seam comes from", why: "Each layer is one loop, and the loop's two ends meet at a point. Stack a few hundred layers and those points line up into a visible line or bumps." },
      { name: "The woodworking idea", why: "Joining two boards end to end leaves an obvious joint. A scarf joint overlaps them along a long, sloping cut instead, so the join is hard to see." },
      { name: "Same thing in plastic", why: "The nozzle starts the loop with almost no plastic and slowly ramps up. When it comes back around, it tapers off right on top of that start, so there's no bump and no gap." },
      { name: "Turn it on", why: "In Bambu Studio, search the settings for \"scarf seam\" and choose Contour (outer walls only) or Contour and hole (holes too). The default is None." },
      { name: "Where it helps most", why: "Smooth, curved surfaces like vases and cylinders. On parts with sharp corners, the seam can still hide in a corner on its own." }
    ],
    caution: "From the further reading below, not the video: scarf seams add print time and work less well on sharp corners and overhangs, so the scarf guide recommends turning on Conditional scarf joint, which uses it only on smooth curves. Calibrate flow and pressure advance first, and test on a small cylinder.",
    more: [
      { label: "Scarf seam guide and test model (MakerWorld)", url: "https://makerworld.com/models/211686" },
      { label: "Prusa Knowledge Base: seam position and scarf joints", url: "https://help.prusa3d.com/article/seam-position_151069" }
    ],
    noLink: "We couldn't find the original reel's link again; search NexusLabs3d on Facebook."
  },
  {
    id: "truetosize-scanner-calibration",
    title: "TrueToSize: calibrate a printer with a flatbed scanner",
    creator: "RawMechatronicsOrg",
    platform: "GitHub project, MIT licence, work in progress",
    credit: "TrueToSize is by RawMechatronicsOrg, released under the MIT licence; it credits the idea of rebuilding relief from four flatbed scans to LUMEN-PS by Giorgi Samukashvili. This is our own summary.",
    url: "https://github.com/RawMechatronicsOrg/TrueToSize",
    added: "2026-12-26",
    topic: "Calibration",
    setup: "Author's Ender 3 with Clockwork 2 extruder, Klipper, 0.5 mm nozzle, PETG; not yet tried on a second machine",
    gist: "Replaces calibrating by eye with measurement. You print a small test pattern, scan it on an ordinary flatbed scanner at 1200 dpi (about 21 µm per pixel), and a script measures the lines and suggests one setting to change. Then you repeat. It works because a line printed straight onto the plate has its height fixed by the nozzle gap, so its width tells you how much plastic actually came out.",
    points: [
      { name: "How it works", why: "Generator scripts write the test G-code plus a plan of every line; analysis scripts measure the scan against that plan; a viewer shows the surface relief in 3D." },
      { name: "What it can measure", why: "Pressure advance, flow, maximum volumetric speed, nozzle height across the bed, elephant foot and ringing, each turned into a number instead of a guess." },
      { name: "A lesson from the author's printer", why: "Line width varied about ±8% until the extruder drive gear was cleaned and greased, then about ±1%. A slipping gear looks like a settings problem, so check the hardware first." },
      { name: "Try it without printing", why: "Install the requirements and run the pressure-advance scorer on the example scans in the repo; it should report zero at PA 0.0227." },
      { name: "Before using it on our printers", why: "The G-code calls macros that exist only on the author's Klipper printer. Edit generators/printer.json first, and expect extra work for Bambu printers, which don't run Klipper." }
    ],
    caution: "Early-stage and tested on one printer, one scanner and one plastic. Treat it as a method to learn from and a project to watch, not a ready tool for the Bambu fleet. Our Calibration section is still the place to start."
  },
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
