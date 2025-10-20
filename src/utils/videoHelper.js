import { getImageUrl } from './imageHelper';

/**
 * Content Types:
 * 0 = Vimeo
 * 1 = YouTube
 * 2 = File
 * 3 = Website
 * 4 = Loom
 */

export const ContentType = {
  VIMEO: 0,
  YOUTUBE: 1,
  FILE: 2,
  WEBSITE: 3,
  LOOM: 4
};

/**
 * Get embed URL for video content based on content type
 * @param {Object} content - The content object with contentType and filePath
 * @returns {string} The embed URL
 */
export const getVideoEmbedUrl = (content) => {
  if (!content || !content.filePath) return null;

  const { contentType, filePath } = content;

  switch(contentType) {
    case ContentType.VIMEO: {
      // Extract Vimeo ID from URL or use as-is if it's just an ID
      const vimeoId = extractVimeoId(filePath);
      return `https://player.vimeo.com/video/${vimeoId}`;
    }

    case ContentType.YOUTUBE: {
      // Extract YouTube ID from URL or use as-is if it's just an ID
      const youtubeId = extractYouTubeId(filePath);
      return `https://www.youtube.com/embed/${youtubeId}`;
    }

    case ContentType.LOOM: {
      // Extract Loom ID from URL or use as-is if it's just an ID
      const loomId = extractLoomId(filePath);
      return `https://www.loom.com/embed/${loomId}`;
    }

    case ContentType.FILE:
      // Use existing image helper for file paths
      return getImageUrl(filePath);

    case ContentType.WEBSITE:
      // Return the URL as-is for websites
      return filePath;

    default:
      return null;
  }
};

/**
 * Extract Vimeo video ID from various URL formats
 */
function extractVimeoId(url) {
  if (!url) return '';

  // If it's already just an ID (numbers only)
  if (/^\d+$/.test(url)) return url;

  // Extract from various Vimeo URL formats
  const patterns = [
    /vimeo\.com\/(\d+)/,
    /player\.vimeo\.com\/video\/(\d+)/
  ];

  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match) return match[1];
  }

  return url;
}

/**
 * Extract YouTube video ID from various URL formats
 */
function extractYouTubeId(url) {
  if (!url) return '';

  // If it's already just an ID
  if (/^[a-zA-Z0-9_-]{11}$/.test(url)) return url;

  // Extract from various YouTube URL formats
  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/)([a-zA-Z0-9_-]{11})/,
    /youtube\.com\/embed\/([a-zA-Z0-9_-]{11})/,
    /youtube\.com\/v\/([a-zA-Z0-9_-]{11})/
  ];

  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match) return match[1];
  }

  return url;
}

/**
 * Extract Loom video ID from various URL formats
 */
function extractLoomId(url) {
  if (!url) return '';

  // If it's already just an ID
  if (/^[a-f0-9]{32}$/.test(url)) return url;

  // Extract from Loom URL formats
  const patterns = [
    /loom\.com\/share\/([a-f0-9]{32})/,
    /loom\.com\/embed\/([a-f0-9]{32})/
  ];

  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match) return match[1];
  }

  return url;
}

/**
 * Get content type icon class
 */
export const getContentIcon = (contentType) => {
  switch(contentType) {
    case ContentType.VIMEO:
    case ContentType.YOUTUBE:
    case ContentType.LOOM:
      return 'video';
    case ContentType.FILE:
      return 'file';
    case ContentType.WEBSITE:
      return 'link';
    default:
      return 'file';
  }
};

/**
 * Check if content is a video type
 */
export const isVideoContent = (contentType) => {
  return [ContentType.VIMEO, ContentType.YOUTUBE, ContentType.LOOM].includes(contentType);
};

/**
 * Check if content is a file type
 */
export const isFileContent = (contentType) => {
  return contentType === ContentType.FILE;
};

/**
 * Check if content is a website link
 */
export const isWebsiteContent = (contentType) => {
  return contentType === ContentType.WEBSITE;
};
