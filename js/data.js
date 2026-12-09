// Portfolio projects shown as cards on index.html.
// Each object has: id, title, category, description, image, alt,
// plus my own fields: year and role.
const projects = [
  {
    id: 1,
    title: "Shanghai Football Only",
    category: "Event",
    year: 2024,
    role: "Co-curator, Co-investor & Visual Designer",
    description: "A one-day football fan art expo I co-curated and co-funded. 400 tickets sold out in 10 days.",
    image: "images/football-only.jpg",
    link: "detail.html",
    alt: "Shanghai Football Only fan art expo"
  },
  {
    id: 2,
    title: "Misunderstandings of Social Phobia",
    category: "Design",
    year: 2024,
    role: "UI Designer",
    description: "An interactive app that helps people with social anxiety connect, share experiences and support each other.",
    image: "images/social-phobia.jpg",
    link: "files/social-phobia.pdf",
    alt: "App screens from Misunderstandings of Social Phobia"
  },
  {
    id: 3,
    title: "Moon Jelly Desserts",
    category: "Design",
    year: 2025,
    role: "Brand & Logo Designer",
    description: "A dessert brand inspired by the life of the moon jellyfish: \"Written on water, tasted in memory.\"",
    image: "images/moon-jelly.jpg",
    link: "files/moon-jelly-brand-book.pdf",
    alt: "Moon Jelly Desserts logo and brand design"
  },
  {
    id: 4,
    title: "Pink Prejudice",
    category: "Portrait",
    year: 2025,
    role: "Artist (Vector Self-Portrait)",
    description: "A vector self-portrait about my pink hair and the emojis of judgment it attracts from others.",
    image: "images/pink-prejudice.jpg",
    link: "",
    details: "This vector self-portrait centers on my pink hair, adorned with lots of emojis. The “non-conventional” colored hair is not just an aesthetic expression, but also an excuse for others to judge us. In my work, I use collaged emojis and contrasting colors to express the statements sent through my hair.",
    alt: "Vector self-portrait with pink hair surrounded by emojis"
  },
  {
    id: 5,
    title: "Welcome to the Emo Parade",
    category: "Portrait",
    year: 2025,
    role: "Artist (Raster Self-Portrait)",
    description: "A raster self-portrait of me styled as an emo kid for an MCR concert, exploring identity as performance.",
    image: "images/emo-parade.jpg",
    link: "",
    details: "In the raster self-portrait, I'm styled as an Emo Kid, with exaggerated eyeliner, black clothing, and even blood-stained makeup. Through this work, I explore the performative nature of identity, which is why I dressed up to attend the MCR concert. I painted myself on that day; the classic symbols of emo aesthetics present an individual yet collective expression.",
    alt: "Raster self-portrait in emo makeup and black clothing"
  },
  {
    id: 6,
    title: "Blue Is the Color",
    category: "Portrait",
    year: 2025,
    role: "Artist (Photograph Self-Portrait)",
    description: "A poster-style photo collage of me in a Chelsea jersey, about personal and collective fan identity.",
    image: "images/blue-is-the-color.jpg",
    link: "",
    details: "This artwork features a photograph of me wearing a Chelsea FC jersey as the main element, combined with other related visual components to create the feeling of a poster. By collaging multiple images and texts related to my identity as a fan, this work explores the relationship between collective identity and personal identity.",
    alt: "Blue halftone poster collage of me in a Chelsea jersey"
  },
  {
    id: 7,
    title: "The Face Being Interpreted",
    category: "Portrait",
    year: 2025,
    role: "Artist (Collage Self-Portrait)",
    description: "A collage self-portrait using Chinese physiognomy labels to question how society judges people by appearance.",
    image: "images/face-interpreted.jpg",
    link: "",
    details: "This work uses collage and traditional Chinese physiognomy labeling to reveal society's preference for appearance. Combining collage with annotations makes it appear like data analysis, yet abstract, reflecting on a society that defines others by their appearance.",
    alt: "Collage self-portrait annotated with physiognomy labels"
  },
  {
    id: 8,
    title: "GenZ Girls on Stage",
    category: "Editorial",
    year: 2025,
    role: "Editor-in-Chief, Cover & Layout Designer",
    description: "A 5-person CCT250 zine on Gen Z women in pop. I designed the cover, the Chappell Roan and Tyla spreads, and unified the final layout.",
    image: "images/genz-girls-zine.jpg",
    link: "files/genz-girls-process.pdf",
    alt: "Front and back cover of the GenZ Girls on Stage zine, styled as a cassette case with stars"
  },
  {
    id: 9,
    title: "Persephone, Again",
    category: "Film",
    year: 2026,
    role: "Cinematographer & Pomegranate Motif Design",
    description: "A CCT353 group short film retelling the Persephone myth. I shot the film and designed its pomegranate motif.",
    image: "images/persephone-again.jpg",
    link: "https://drive.google.com/file/d/1BBFFWEYaciQ2j8QjdAR23T8No7M0GnbK/view?usp=drive_link",
    alt: "Film still of broken pomegranates in red juice from Persephone, Again"
  }
];
