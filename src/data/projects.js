// ─────────────────────────────────────────────────────────────
//  PROJECTS
//
//  How to add a Google Drive video:
//    1. In Drive, set the file to "Anyone with the link → Viewer".
//    2. Copy the link: https://drive.google.com/file/d/FILE_ID/view
//    3. Paste the full link (or just FILE_ID) into `driveId`.
//  The card cover is pulled from Drive automatically when there is no `cover`.
//
//  Optional fields
//    cover   : image path in /public (e.g. 'work/chair.jpg') or full URL
//    preview : short muted .mp4 in /public that plays on hover (e.g. 'work/chair.mp4')
//    images  : extra images shown in the project popup. Paths, URLs or
//              { drive: 'FILE_ID' } for images stored in Drive.
//    youtube : YouTube video/Shorts link (or ID), plays in the popup
//    more    : extra YouTube links shown under the main video
//    links   : buttons in the popup, e.g. [{ label: 'YouTube', href: '...' }]
//    art     : fallback cover style while media is missing:
//              'orbit' | 'wire' | 'ui' | 'grid' | 'type' | 'halftone'
// ─────────────────────────────────────────────────────────────

export const categories = ['All', '3D & Motion', 'UI/UX']

export const projects = [
  {
    id: 'featured-reel',
    title: 'Featured Works Reel',
    category: '3D & Motion',
    year: '2026',
    role: '3D · Motion · Design',
    tools: ['Blender', 'After Effects', 'Premiere Pro'],
    summary:
      'A selection of featured work in one reel: 3D animation, motion design and visual craft, cut together to show range and finish.',
    driveId: 'https://drive.google.com/file/d/1zOvhHFVClGSThte0WwZ_vtPDq1C3XXJa/view?usp=drive_link',
    cover: '',
    preview: '',
    images: [],
    art: 'orbit',
  },
  {
    id: 'con-artist-files',
    title: 'Con Artist Files — YouTube',
    category: '3D & Motion',
    year: '2026',
    role: 'Video editing · Motion graphics',
    tools: ['Premiere Pro', 'After Effects'],
    summary:
      'I worked with the YouTuber behind Con Artist Files, editing videos and Shorts for the channel: story-led edits, motion graphics and pacing built to keep viewers watching.',
    youtube: 'https://youtube.com/shorts/Z0gmfzLFVOM',
    more: [
      'https://youtube.com/shorts/UmL7ueBTeA0',
      'https://youtube.com/shorts/E-SxMcT_YbY',
      'https://youtube.com/shorts/EEjyE07nhw4',
      'https://youtube.com/shorts/eYKajOw0pIg',
      'https://youtube.com/shorts/GOCuRS7omWM',
      'https://youtube.com/shorts/WKcTE4IPHqk',
    ],
    links: [
      { label: 'Watch on YouTube', href: 'https://www.youtube.com/@ConArtistFiles' },
      { label: 'All videos on Drive', href: 'https://drive.google.com/drive/folders/1Xsu1CwVr3jcndHdsr7cVZXyveVrzvZU1?usp=drive_link' },
    ],
    driveId: '',
    cover: '',
    preview: '',
    images: [],
    art: 'orbit',
  },
  {
    id: 'website-ui-motion',
    title: 'Website UI Design',
    category: 'UI/UX',
    year: '2026',
    role: 'UI design · Interaction · Motion',
    tools: ['Figma', 'After Effects'],
    summary:
      'A website interface designed in Figma and brought to life in After Effects: clear layout, a consistent visual system and motion that shows how each screen and interaction should feel.',
    driveId: 'https://drive.google.com/file/d/1WJTFwLSaYNe1zmCgjVGYdwBnRNPeuawJ/view?usp=drive_link',
    cover: '',
    preview: '',
    images: [],
    art: 'ui',
  },
  {
    id: 'smart-parking',
    title: 'AI Smart Parking System',
    category: 'UI/UX',
    year: '2026',
    role: 'Capstone · Product design · Full-stack',
    tools: ['React', 'FastAPI', 'PostgreSQL'],
    summary:
      'Capstone project: a full AI-based parking management system with automatic number plate detection and recognition, live parking slot detection and a React dashboard to run it all, backed by FastAPI and PostgreSQL.',
    driveId: 'https://drive.google.com/file/d/1Woe4qS1nXtY6j13vJvrKk2VusVxowj3z/view?usp=drive_link',
    cover: '',
    preview: '',
    images: [],
    art: 'grid',
  },
  {
    id: 'blender-robot',
    title: '3D Robot',
    category: '3D & Motion',
    year: '2026',
    role: '3D modelling · Materials · Animation',
    tools: ['Blender'],
    summary:
      'A robot character modelled, textured and lit in Blender, with clean hard-surface detail and a finish ready for animation.',
    driveId: 'https://drive.google.com/file/d/1MNXT7ukUgG3wIYEXKgAQH-gc-v0QPw9I/view?usp=drive_link',
    cover: '',
    preview: '',
    images: [],
    art: 'wire',
  },
  {
    id: 'product-motion',
    title: 'Watch Animation',
    category: '3D & Motion',
    year: '2025',
    role: '3D modelling · Animation · Lighting',
    tools: ['Blender'],
    summary:
      'Launch-ready 3D watch animation built in Blender: modelled from reference, lit like a studio shoot and cut to a tight rhythm so the product reads in the first three seconds.',
    driveId: 'https://drive.google.com/file/d/1fb2ZmcFLJ7b2jBZY-amqfa1FM4lKK0rv/view?usp=drive_link',
    cover: '',
    preview: '',
    images: [],
    art: 'orbit',
  },
  {
    id: 'wine-fin',
    title: 'Wine Animation',
    category: '3D & Motion',
    year: '2026',
    role: '3D modelling · Materials · Animation',
    tools: ['Blender'],
    summary:
      'A 3D wine product animation built in Blender: glass and liquid materials, studio lighting and smooth camera moves that show off the product.',
    driveId: 'https://drive.google.com/file/d/1qd7wn9-AID_LeacEIuy45UhH9Ey2SqyS/view?usp=drive_link',
    cover: '',
    preview: '',
    images: [],
    art: 'orbit',
  },
  {
    id: 'knife',
    title: '3D Knife',
    category: '3D & Motion',
    year: '2026',
    role: '3D modelling · Materials · Animation',
    tools: ['Blender'],
    summary:
      'A knife modelled, textured and lit in Blender, with realistic metal and handle materials and a clean product-style presentation.',
    driveId: 'https://drive.google.com/file/d/1XM0CSA9kmpIeeHADC3MnW6jEG0DfGpEZ/view?usp=drive_link',
    cover: '',
    preview: '',
    images: [],
    art: 'wire',
  },
]
