// Image optimization utilities
export const getOptimizedImageUrl = (url, width = 800, quality = 80) => {
  if (url.includes('unsplash.com')) {
    return `${url}&w=${width}&q=${quality}&fm=webp&auto=format`;
  }
  return url;
};

export const preloadImage = (src) => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = resolve;
    img.onerror = reject;
    img.src = src;
  });
};

export const preloadCriticalImages = async (imageUrls) => {
  const promises = imageUrls.map(url => preloadImage(url));
  try {
    await Promise.all(promises);
  } catch (error) {
    console.warn('Some images failed to preload:', error);
  }
};

// WebP support detection
export const supportsWebP = () => {
  const canvas = document.createElement('canvas');
  canvas.width = 1;
  canvas.height = 1;
  return canvas.toDataURL('image/webp').indexOf('data:image/webp') === 0;
};

// Generate responsive image sizes
export const getResponsiveImageSizes = (baseUrl) => {
  const sizes = [400, 800, 1200, 1600];
  return sizes.map(size => ({
    size,
    url: getOptimizedImageUrl(baseUrl, size, 80)
  }));
};