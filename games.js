// The games this patcher knows, with the words its page uses for each. Each game's patch data is
// games/<id>/patchdata.js, written by that game's tools/release.py; this file is edited by hand.
//   game      the original game's name, as the page says it ("Your copy of ...")
//   set       the MAME set's name (its zip, and the Darksoft-style folder's)
//   setLong   what the set is, for the "different version" message
//   blurb     one line for the list of games
//   page      the game's itch.io page
//   credit    the footer's line
//   tag       the heading's word after the game's name (optional, default "Plus")
(function (root) {
  var GAMES = [
    {
      id: "bjplus",
      name: "Blue's Journey Plus",
      game: "Blue's Journey",
      set: "bjourney",
      setLong: "Blue's Journey / Raguy, ALM-001 ~ ALH-001",
      blurb: "The charming 1990 platformer, polished: big Blue artwork, a pause menu, a new translation and many fixes.",
      page: "https://powerwindows.itch.io/blues-journey-plus",
      credit: "Blue's Journey © 1990 Alpha Denshi / SNK. Blue's Journey Plus is an unofficial fan project by " +
              "Loren Vanderbilt III."
    },
    {
      id: "timplus",
      name: "The Irritating Maze Plus",
      game: "The Irritating Maze",
      set: "irrmaze",
      setLong: "The Irritating Maze / Ultra Denryu Iraira Bou",
      blurb: "The trackball-only arcade maze, made playable with a joystick on the home console and any MVS.",
      page: "https://powerwindows.itch.io/the-irritating-maze-plus",
      credit: "The Irritating Maze © 1997 SNK / Saurus. The Irritating Maze Plus is an unofficial fan project by " +
              "Loren Vanderbilt III."
    },
    {
      id: "ad-devmenu",
      name: "Andro Dunos Dev Menu",
      tag: "Dev Menu",
      game: "Andro Dunos",
      set: "androdun",
      setLong: "Andro Dunos, NGM-049 ~ NGH-049",
      blurb: "The 1992 shooter with its hidden developer menus switched on: a stage select, test modes, the " +
             "ending, and options mid-game.",
      page: "https://powerwindows.itch.io/ad-devmenu",
      credit: "Andro Dunos © 1992 Visco. Andro Dunos Dev Menu is an unofficial fan project by Loren Vanderbilt " +
              "III. The developer mode was found by Sudden Desu (@suddendesu on x.com): this hack only makes it " +
              "accessible to everyone."
    },
    {
      id: "jjkplus",
      name: "Joy Joy Kid Plus",
      game: "Puzzled / Joy Joy Kid",
      set: "joyjoy",
      setLong: "Puzzled / Joy Joy Kid, NGM-021 ~ NGH-021",
      blurb: "SNK's 1990 falling-block puzzler, updated: a new 1 Player Plus mode with modern controls on a " +
             "bigger, redrawn screen, a title menu and a new translation.",
      page: "https://powerwindows.itch.io/joy-joy-kid-plus",
      credit: "Puzzled / Joy Joy Kid © 1990 SNK. Joy Joy Kid Plus is an unofficial fan project by Loren " +
              "Vanderbilt III."
    }
  ];
  if (typeof module !== "undefined") module.exports = GAMES;
  else root.NGGAMES = GAMES;
})(this);
