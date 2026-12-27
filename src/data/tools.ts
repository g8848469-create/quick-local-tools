export interface ToolItem {
  slug: string;
  href: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  category: string;
  group: 'Image' | 'Creator' | 'PDF';
  badge: string;
  accent: 'indigo' | 'emerald' | 'rose' | 'amber';
  formats: string[];
  icon:
    | 'compress'
    | 'convert'
    | 'safezone'
    | 'heic'
    | 'circle'
    | 'youtube'
    | 'resize'
    | 'pdfmerge'
    | 'pdfsplit'
    | 'counter';
  keywords: string[];
}

export const SITE = {
  name: 'QuickLocalTools',
  url: 'https://quick-local-tools.pages.dev',
  email: 'quicklocaltools@gmail.com',
  description:
    'Fast, free, 100% client-side browser tools. Compress & resize images, convert WebP/HEIC, merge & split PDFs, crop circle PFPs, check Shorts safe zones, and count social captions — zero uploads.',
};

export const TOOLS: ToolItem[] = [
  {
    slug: 'discord-image-compressor',
    href: '/discord-image-compressor',
    title: 'Discord Image Compressor',
    shortTitle: 'Discord Compressor',
    tagline: 'Shrink PNG, JPG & WebP under 10 MB — or any custom target.',
    description:
      'Compress large screenshots, artwork, and photos right in your browser to fit Discord’s 10 MB free upload limit (or custom MB target) without uploading anything.',
    category: 'Compression',
    group: 'Image',
    badge: 'Under 10 MB',
    accent: 'indigo',
    formats: ['PNG', 'JPG', 'WebP'],
    icon: 'compress',
    keywords: [
      'discord image compressor',
      'compress image under 10mb',
      'shrink png for discord',
      'reduce image size in browser',
      'no upload image compressor',
    ],
  },
  {
    slug: 'webp-to-png',
    href: '/webp-to-png',
    title: 'WebP to PNG / JPG Converter',
    shortTitle: 'WebP to PNG',
    tagline: 'Instant batch conversion with transparency & quality control.',
    description:
      'Convert WebP images to crisp PNG (preserving alpha transparency) or compact JPG directly in your browser. Batch supported, instant downloads, zero uploads.',
    category: 'Converter',
    group: 'Image',
    badge: 'Batch Ready',
    accent: 'emerald',
    formats: ['WebP → PNG', 'WebP → JPG'],
    icon: 'convert',
    keywords: [
      'webp to png',
      'webp to jpg converter',
      'convert webp offline',
      'batch webp to png',
      'no upload webp converter',
    ],
  },
  {
    slug: 'shorts-safe-zone',
    href: '/shorts-safe-zone',
    title: 'Shorts Safe-Zone Previewer',
    shortTitle: 'Shorts Safe Zone',
    tagline: 'Check TikTok, Reels & YouTube Shorts UI overlaps before posting.',
    description:
      'Upload a 9:16 video frame or screenshot to preview button, caption, and navigation overlays for TikTok, Instagram Reels, and YouTube Shorts — and export the guide.',
    category: 'Creator Tools',
    group: 'Creator',
    badge: '9:16 Overlay',
    accent: 'rose',
    formats: ['TikTok', 'Reels', 'Shorts'],
    icon: 'safezone',
    keywords: [
      'tiktok safe zone checker',
      'youtube shorts safe zone overlay',
      'instagram reels safe zone template',
      '9:16 safe area previewer',
    ],
  },
  {
    slug: 'heic-to-jpg',
    href: '/heic-to-jpg',
    title: 'HEIC to JPG & PNG Converter',
    shortTitle: 'HEIC to JPG',
    tagline: 'Convert iPhone HEIC/HEIF photos locally with batch & quality control.',
    description:
      'Convert Apple iPhone HEIC and HEIF photos to universal JPG or lossless PNG right in your browser using heic2any. Batch ready with adjustable JPG quality and zero uploads.',
    category: 'Converter',
    group: 'Image',
    badge: 'iPhone Photos',
    accent: 'amber',
    formats: ['HEIC → JPG', 'HEIC → PNG'],
    icon: 'heic',
    keywords: [
      'heic to jpg',
      'heic to png converter',
      'convert iphone heic in browser',
      'batch heic converter no upload',
    ],
  },
  {
    slug: 'circle-crop-pfp',
    href: '/circle-crop-pfp',
    title: 'Circle Crop PFP Maker',
    shortTitle: 'Circle PFP Maker',
    tagline: 'Make crisp circular avatars with drag, zoom & border rings.',
    description:
      'Create transparent circular profile pictures for Discord, TikTok, Instagram, and X. Drag to reposition, zoom smoothly, add a solid or gradient border ring, and export PNG.',
    category: 'Creator Tools',
    group: 'Creator',
    badge: 'Transparent PNG',
    accent: 'indigo',
    formats: ['Discord', 'TikTok', 'Instagram'],
    icon: 'circle',
    keywords: [
      'circle crop image',
      'circle pfp maker',
      'discord avatar cropper',
      'round profile picture maker border',
    ],
  },
  {
    slug: 'youtube-thumbnail-resizer',
    href: '/youtube-thumbnail-resizer',
    title: 'YouTube Thumbnail & Banner Resizer',
    shortTitle: 'YouTube Resizer',
    tagline: '1280×720 thumbnails under 2 MB & 2560×1440 banners with safe zones.',
    description:
      'Crop and resize YouTube thumbnails to 1280×720 (auto-kept under YouTube’s 2 MB limit) and channel banners to 2560×1440 with desktop, mobile, and TV safe-area overlays.',
    category: 'Creator Tools',
    group: 'Creator',
    badge: '2 MB Auto-Fit',
    accent: 'rose',
    formats: ['1280×720', '2560×1440'],
    icon: 'youtube',
    keywords: [
      'youtube thumbnail resizer',
      'youtube thumbnail under 2mb',
      'youtube banner safe zone cropper',
      '2560x1440 channel art resizer',
    ],
  },
  {
    slug: 'image-resizer',
    href: '/image-resizer',
    title: 'Quick Image Resizer',
    shortTitle: 'Image Resizer',
    tagline: 'Resize by custom px with aspect-ratio lock & social presets.',
    description:
      'Fast local image resizer with aspect-ratio lock, fit/crop options, and one-click presets for Instagram Post, Instagram Story, TikTok, Etsy Listing, and X/Twitter.',
    category: 'Editing',
    group: 'Image',
    badge: 'Social Presets',
    accent: 'emerald',
    formats: ['PNG', 'JPG', 'WebP'],
    icon: 'resize',
    keywords: [
      'online image resizer',
      'resize image custom pixels',
      'instagram post image resizer',
      'etsy listing photo resizer',
    ],
  },
  {
    slug: 'pdf-merge',
    href: '/pdf-merge',
    title: 'Private PDF Merger',
    shortTitle: 'PDF Merge',
    tagline: 'Combine multiple PDFs in custom order with zero uploads.',
    description:
      'Merge multiple PDF documents into one clean file directly in your browser using pdf-lib. Reorder files, see page counts & sizes, and download privately.',
    category: 'PDF Tools',
    group: 'PDF',
    badge: 'Zero Uploads',
    accent: 'amber',
    formats: ['Multi-PDF', 'Reorder'],
    icon: 'pdfmerge',
    keywords: [
      'merge pdf in browser',
      'private pdf merger',
      'combine pdfs no upload',
      'offline pdf combiner',
    ],
  },
  {
    slug: 'pdf-split',
    href: '/pdf-split',
    title: 'Private PDF Splitter & Extractor',
    shortTitle: 'PDF Split',
    tagline: 'Extract page ranges or split every page into a ZIP download.',
    description:
      'Extract exact pages or ranges (like 1-3, 5, 8-10) into a single PDF — or split every page into separate PDFs packed into one ZIP file — 100% locally.',
    category: 'PDF Tools',
    group: 'PDF',
    badge: 'Ranges & ZIP',
    accent: 'indigo',
    formats: ['Extract', 'Split ZIP'],
    icon: 'pdfsplit',
    keywords: [
      'split pdf in browser',
      'extract pdf pages no upload',
      'private pdf splitter',
      'split pdf to zip',
    ],
  },
  {
    slug: 'caption-character-counter',
    href: '/caption-character-counter',
    title: 'Caption, Word & Hashtag Counter',
    shortTitle: 'Caption Counter',
    tagline: 'Live limits for TikTok, Instagram, YouTube & X plus hashtag tools.',
    description:
      'Count characters (with/without spaces), words, lines, and #hashtags with live progress bars for TikTok, Instagram (30-tag tracker), YouTube, and X/Twitter.',
    category: 'Creator Tools',
    group: 'Creator',
    badge: 'Live Limits',
    accent: 'emerald',
    formats: ['IG · 30 Tags', 'TikTok', 'X · 280'],
    icon: 'counter',
    keywords: [
      'caption character counter',
      'instagram hashtag counter 30',
      'tiktok caption length checker',
      'youtube description character counter',
      'twitter character counter',
    ],
  },
];
