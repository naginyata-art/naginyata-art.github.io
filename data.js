// ===== Naginyata site content =====
// Edit this file to update profile, links and artworks.
// Artwork images: put files in /images and set image: "images/xxx.jpg"
// "thumb" is the small image for the gallery grid (optional; falls back to "image").
// Use tools/make-images.py to create both sizes automatically.
// "alt" is the text shown when hovering an artwork (falls back to title).
// sample:true shows a small SAMPLE badge. Remove it when a real artwork replaces the sample.

window.SITE = {
  name: "Naginyata",
  role: "Illustrator / Artist",
  introSub: "Digital Art · Traditional",
  slogan: "Show my artwork",
  smallText: "Digital and traditional illustration by Naginyata.",
  avatar: "images/profile.webp",

  about: [
    "Hello, I'm Naginyata.",
    "I'm a digital artist and an illustrator with 5+ years of experience in the industry.",
    "I have worked on multiple projects such as character design, game art and sprites, promotional art and indie projects.",
    "I'm also a traditional artist and have been reviewing art supplies for multiple brands as well as independently reviewed products.",
    "Email: naginyata.draws@gmail.com"
  ],

  // Shown as boxes on the About Me screen.
  // Leave url empty ("") to show the link as "coming soon"
  links: [
    { label: "X (Twitter)", handle: "@NagiNyata", url: "https://x.com/NagiNyata" },
    { label: "Instagram", handle: "@naginyata", url: "https://www.instagram.com/naginyata" },
    { label: "Facebook", handle: "", url: "https://www.facebook.com/share/1CZReB86FP/" },
    { label: "VGen", handle: "vgen.co/naginyata", url: "https://vgen.co/naginyata" }
  ],

  // Tab order on the My Work screen ("All" is added last automatically)
  categories: ["Digital Art", "Traditional"],

  artworks: [
    { title: "Moon and Ridges", alt: "Moon and Ridges (sample)", category: "Digital Art", image: "images/sample-01.svg", sample: true },
    { title: "Waves", alt: "Waves (sample)", category: "Digital Art", image: "images/sample-02.svg", sample: true },
    { title: "Circles", alt: "Circles (sample)", category: "Traditional", image: "images/sample-03.svg", sample: true },
    { title: "Diagonal", alt: "Diagonal (sample)", category: "Digital Art", image: "images/sample-04.svg", sample: true },
    { title: "Mountains", alt: "Mountains (sample)", category: "Traditional", image: "images/sample-05.svg", sample: true },
    { title: "Dots", alt: "Dots (sample)", category: "Digital Art", image: "images/sample-06.svg", sample: true }
  ],

  // Contact form endpoint (leave "" until set up).
  // While empty, the form falls back to opening the visitor's mail app
  // addressed to contactEmail.
  // Embeds from social media (shown under the gallery on My work).
  // xTimeline: show the latest posts of the X account. xPosts / instagramPosts: specific post URLs.
  embeds: {
    xTimeline: false,   // X now often shows an empty box for profile timelines, so it is off
    xPosts: [],          // e.g. "https://x.com/NagiNyata/status/123456789"
    instagramPosts: []   // e.g. "https://www.instagram.com/p/XXXXXXXX/"
  },

  // Options in the "Type of request" dropdown
  contactTypes: ["Commission", "Collaboration", "Question", "Other"],

  contactEndpoint: "",
  contactEmail: "naginyata.draws@gmail.com"
};
