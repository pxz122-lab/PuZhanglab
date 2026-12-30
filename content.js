// ALL THE TEXT ON YOUR WEBSITE LIVES IN THIS FILE.
// Change the words between the `backticks`, save, and refresh the page.
// Photos: put the file in the "images" folder, then write e.g. photo: `images/jane.jpg`
// To add an item, copy a whole { ... }, block. To remove one, delete the block.

const LAB = {
  name: `Pu Zhang Lab`,
  university: `Your University`,
  department: `Your Department`,
  address: `Street address, City, State ZIP`,
  email: `pxz122@gmail.com`,

  // Grey bar at the top of every page. Set to `` to hide it.
  banner: `We are recruiting!`,

  // Home page
  mission: `In the Pu Zhang Lab, we study how RNA dysregulation shapes antigen presentation and the immune response to cancer`,
  heroArt: `images/hero.webp`,   // wide picture on white, with an empty middle for the lab name
  groupPhoto: ``,  // e.g. `images/group.jpg`

  // Links shown at the bottom of every page. Leave `` to hide one.
  links: { "Google Scholar": ``, "Bluesky": ``, "X": ``, "GitHub": `` },

  research: {
    intro: [
      `T cells recognize cancer cells through antigens: short peptides displayed on the cell surface by MHC molecules. Tumors can escape immune attack by changing which antigens they display, or by shutting down the machinery that displays them.`,
      `RNA processing and regulation are often disrupted in cancer. These changes can alter which proteins a cell makes, and therefore what the immune system sees. Our lab studies how RNA dysregulation affects antigen presentation, and what this means for anti-tumor immunity.`,
    ],
    projects: [
      { title: `RNA dysregulation in cancer`, text: `RNA is spliced, modified, translated and degraded under tight control, and cancer cells often lose that control. We ask how these changes arise and how they reshape the way tumor cells interact with the immune system.`, photo: `` },
      { title: `Antigen presentation`, text: `Dysregulated RNA can affect both the supply of antigens and the genes needed to process and present them. We study how these changes make tumor cells more, or less, visible to T cells.`, photo: `` },
      { title: `Anti-tumor immunity`, text: `Antigen presentation is central to T cell responses and to many cancer immunotherapies. We aim to understand how RNA dysregulation influences these responses, and whether it could be used to strengthen them.`, photo: `` },
    ],
  },

  pi: {
    name: `Pu Zhang`,
    role: `Principal Investigator`,
    photo: `images/pu-zhang.jpg`,
    bio: [
      `Current position and department.`,
      `Education, postdoctoral training and main discoveries.`,
      `Awards, and interests outside the lab.`,
    ],
  },
  team: [
    { name: `Member name`, role: `Postdoctoral fellow`, bio: `One or two sentences about their project.`, photo: `` },
    { name: `Member name`, role: `PhD student`,         bio: `One or two sentences about their project.`, photo: `` },
    { name: `Member name`, role: `Lab manager`,         bio: `One or two sentences about their role.`,    photo: `` },
  ],
  alumni: [
    // { name: `Name`, role: `PhD student, 2020-2025`, now: `Where they are now` },
  ],

  // type must be: Research, Review or Collaboration. The filter buttons use it.
  publications: [
    { type: `Research`,      title: `Title of a research article`,      authors: `<b>Pu Zhang</b>, Coauthor A, Coauthor B`, journal: `Journal`, year: `Year`, link: ``, cover: `` },
    { type: `Review`,        title: `Title of a review article`,        authors: `<b>Pu Zhang</b>, Coauthor A`,             journal: `Journal`, year: `Year`, link: ``, cover: `` },
    { type: `Collaboration`, title: `Title of a collaborative article`, authors: `Coauthor A, <b>Pu Zhang</b>, Coauthor B`, journal: `Journal`, year: `Year`, link: ``, cover: `` },
  ],

  // Newest first
  news: [
    { year: `Year`, items: [
      { month: `Month`, text: `Welcome a new lab member.` },
      { month: `Month`, text: `Announce a paper, grant or award.` },
    ]},
  ],

  // Lab Fun page
  photos: [
    { photo: ``, caption: `Lab outing` },
    { photo: ``, caption: `Conference trip` },
    { photo: ``, caption: `Birthday or graduation` },
  ],

  join: {
    intro: `Describe your lab's culture and who you would like to hear from.`,
    openings: [
      { who: `Postdoctoral candidates`, how: `Please email your CV and a short description of your scientific interests.` },
      { who: `Graduate students`,       how: `Please email us if you are interested in a rotation.` },
      { who: `Undergraduates`,          how: `Please email us your year, major and availability.` },
    ],
  },
};
