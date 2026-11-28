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
  introSub: "Digital Art · Traditional · Other works",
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
  categories: ["Digital Art", "Traditional", "Other"],

  artworks: [
    { title: "Untitled 01", category: "Digital Art", image: "images/art/digital-01.webp", thumb: "images/thumbs/digital-01.webp" },
    { title: "Untitled 02", category: "Digital Art", image: "images/art/digital-02.webp", thumb: "images/thumbs/digital-02.webp" },
    { title: "Untitled 03", category: "Digital Art", image: "images/art/digital-03.webp", thumb: "images/thumbs/digital-03.webp" },
    { title: "Untitled 04", category: "Digital Art", image: "images/art/digital-04.webp", thumb: "images/thumbs/digital-04.webp" },
    { title: "Untitled 05", category: "Digital Art", image: "images/art/digital-05.webp", thumb: "images/thumbs/digital-05.webp" },
    { title: "Untitled 06", category: "Digital Art", image: "images/art/digital-06.webp", thumb: "images/thumbs/digital-06.webp" },
    { title: "Untitled 07", category: "Digital Art", image: "images/art/digital-07.webp", thumb: "images/thumbs/digital-07.webp" },
    { title: "Untitled 08", category: "Digital Art", image: "images/art/digital-08.webp", thumb: "images/thumbs/digital-08.webp" },
    { title: "Untitled 09", category: "Digital Art", image: "images/art/digital-09.webp", thumb: "images/thumbs/digital-09.webp" },
    { title: "Untitled 10", category: "Digital Art", image: "images/art/digital-10.webp", thumb: "images/thumbs/digital-10.webp" },
    { title: "Untitled 11", category: "Digital Art", image: "images/art/digital-11.webp", thumb: "images/thumbs/digital-11.webp" },
    { title: "Untitled 12", category: "Digital Art", image: "images/art/digital-12.webp", thumb: "images/thumbs/digital-12.webp" },
    { title: "Untitled 13", category: "Digital Art", image: "images/art/digital-13.webp", thumb: "images/thumbs/digital-13.webp" },
    { title: "Untitled 14", category: "Digital Art", image: "images/art/digital-14.webp", thumb: "images/thumbs/digital-14.webp" },
    { title: "Untitled 15", category: "Digital Art", image: "images/art/digital-15.webp", thumb: "images/thumbs/digital-15.webp" },
    { title: "Untitled 01", category: "Traditional", image: "images/art/trad-01.webp", thumb: "images/thumbs/trad-01.webp" },
    { title: "Untitled 02", category: "Traditional", image: "images/art/trad-02.webp", thumb: "images/thumbs/trad-02.webp" },
    { title: "Untitled 03", category: "Traditional", image: "images/art/trad-03.webp", thumb: "images/thumbs/trad-03.webp" },
    { title: "Untitled 04", category: "Traditional", image: "images/art/trad-04.webp", thumb: "images/thumbs/trad-04.webp" },
    { title: "Untitled 05", category: "Traditional", image: "images/art/trad-05.webp", thumb: "images/thumbs/trad-05.webp" },
    { title: "Untitled 06", category: "Traditional", image: "images/art/trad-06.webp", thumb: "images/thumbs/trad-06.webp" },
    { title: "Untitled 07", category: "Traditional", image: "images/art/trad-07.webp", thumb: "images/thumbs/trad-07.webp" },
    { title: "Untitled 01", category: "Other", image: "images/art/other-01.webp", thumb: "images/thumbs/other-01.webp" },
    { title: "Untitled 02", category: "Other", image: "images/art/other-02.webp", thumb: "images/thumbs/other-02.webp" },
    { title: "Untitled 03", category: "Other", image: "images/art/other-03.webp", thumb: "images/thumbs/other-03.webp" },
    { title: "Untitled 04", category: "Other", image: "images/art/other-04.webp", thumb: "images/thumbs/other-04.webp" },
    { title: "Untitled 05", category: "Other", image: "images/art/other-05.webp", thumb: "images/thumbs/other-05.webp" },
    { title: "Untitled 06", category: "Other", image: "images/art/other-06.webp", thumb: "images/thumbs/other-06.webp" },
    { title: "Untitled 07", category: "Other", image: "images/art/other-07.webp", thumb: "images/thumbs/other-07.webp" },
    { title: "Untitled 08", category: "Other", image: "images/art/other-08.webp", thumb: "images/thumbs/other-08.webp" }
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

  // Japanese version of the texts above (shown when the visitor taps the language button).
  // Anything missing here falls back to the English text. Keep it in step with the English text above.
  ja: {
    role: "イラストレーター / アーティスト",
    introSub: "デジタルアート ・ アナログ ・ その他の作品",
    slogan: "わたしの作品を\u200b見てね",
    smallText: "Naginyataによる\u200bデジタル／アナログの\u200bイラストです。",
    about: [
      "こんにちは、Naginyataです。",
      "デジタルアーティスト／イラストレーターとして、5年以上この業界で活動しています。",
      "キャラクターデザイン、ゲームアートやスプライト、プロモーション用イラスト、インディープロジェクトなど、さまざまな案件に携わってきました。",
      "アナログでも制作していて、複数のブランドからの画材レビューや、自分で選んだ製品のレビューも行っています。",
      "メール: naginyata.draws@gmail.com"
    ],
    categories: { "Digital Art": "デジタルアート", "Traditional": "アナログ", "Other": "その他" },
    contactTypes: { "Commission": "制作のご依頼", "Collaboration": "コラボ", "Question": "ご質問", "Other": "その他" }
  },

  // Options in the "Type of request" dropdown
  contactTypes: ["Commission", "Collaboration", "Question", "Other"],

  contactEndpoint: "",
  contactEmail: "naginyata.draws@gmail.com"
};
