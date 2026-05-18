/**
 * Resolves local assets stored in the public folder.
 */
export function getAssetUrl(path: string) {
  if (!path) return "";
  if (path.startsWith("http") || path.startsWith("blob:") || path.startsWith("data:")) {
    return path;
  }
  
  // Since all images are stored in the public directory, they are served at the root
  let cleanPath = path;
  if (!cleanPath.startsWith("/")) {
    cleanPath = `/${cleanPath}`;
  }
  
  return cleanPath;
}
