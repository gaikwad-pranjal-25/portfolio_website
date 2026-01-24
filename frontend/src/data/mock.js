// Helper function to get proxied Google Drive URL
const getProxiedImageUrl = (fileId) => {
  const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
  return `${BACKEND_URL}/api/proxy/gdrive/${fileId}`;
};

// Portfolio data
export const portfolioProjects = [
  {
    id: 1,
    title: "Introduction",
    category: "video-edits",
    thumbnail:"/Thumbnail/Intro.png",
    videoUrl: "/Videos/Intro.mp4",
    description: "Creative introduction video showcasing editing skills"
  },
  {
    id: 2,
    title: "Podcast Edit",
    category: "video-edits",
    thumbnail: "/Thumbnail/Podcast.png",
    videoUrl: "https://drive.google.com/file/d/1Xa_6jR0BTR8s8vsXLubsE4GNBSEuXf_-/preview",
    description: "Professional podcast editing with engaging visuals"
  },
  {
    id: 3,
    title: "Goan Food Fest Edit",
    category: "video-edits",
    thumbnail: "/Thumbnail/Goan Food fest.png",
    videoUrl: "/Videos/Goan food fest.mp4",
    description: "Vibrant food festival coverage with dynamic editing"
  },
  {
    id: 4,
    title: "Ponds Gel Moisturizer Flyer",
    category: "flyer-ad",
    thumbnail: "/Thumbnail/Pondsthumb.png",
    videoUrl: "/Images/POND’S.png",
    description: "Eye-catching product advertisement design"
  },
  {
    id: 5,
    title: "Bellavita Perfume Ad",
    category: "flyer-ad",
    thumbnail: "/Thumbnail/bellavita.jpg",
    videoUrl: "/Videos/bellavita.mp4",
    description: "Elegant perfume advertisement with premium aesthetic"
  },
  {
    id: 6,
    title: "Planner Design",
    category: "flyer-ad",
    thumbnail: "/Thumbnail/Plannerthumb.png",
    videoUrl: "/Images/PLANNER.png",
    description: "Functional and aesthetic planner design"
  },
  {
    id: 7,
    title: "AI Image Generation",
    category: "ai-generation",
    thumbnail: "/Thumbnail/AIImgThumb.png",
    videoUrl: "/Images/2.png",
    description: "AI-powered creative image generation showcase"
  },
  {
    id: 8,
    title: "AI Video Generation and Edit",
    category: "ai-generation",
    thumbnail:"/Thumbnail/AIGen thumb.png",
    videoUrl: "https://drive.google.com/file/d/1LCHE_rmAQdM2w1QALf8-ob4rZqzsx-KX/preview",
    description: "Cutting-edge AI video generation and editing"
  }
];

export const categories = [
  { id: 'all', label: 'All Work' },
  { id: 'video-edits', label: 'Video Edits' },
  { id: 'flyer-ad', label: 'Flyer, Ad & Others' },
  { id: 'ai-generation', label: 'AI Generation' }
];

export const skills = [
  'Video Editing',
  'AI Image & Video Generation',
  'Logo Designing',
  'Flyer & Ad Designing',
  'Trending Reels & Short-form Edits'
];

export const tools = [
  'Canva',
  'DaVinci Resolve',
  'CapCut',
  'VN Editor'
];

export const aboutText = `I'm a Creative Editor who turns ideas into visuals that grab attention and hold it. From high-impact video edits to AI-generated images & videos, I blend creativity with trends to create content that stands out in a fast-moving digital world.

Whether it's reels, ads, flyers, logos, or trending edits, I focus on clean visuals, strong storytelling, and results that actually connect with the audience. I don't just edit—I enhance, experiment, and elevate every project.`;

export const contactInfo = {
  email: 'pranjalpg.05@gmail.com',
  phone: '+91 9359494364',
  location: 'Pune, India',
  linkedin: {
    name: 'Pranjal Gaikwad',
    url: 'https://www.linkedin.com/in/pranjal-gaikwad-4994b62aa/'
  },
  profileImage: getProxiedImageUrl("12Mz03c_ZEZry668RZ4aXglzgcDNoW9Pj")
};
