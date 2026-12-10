export function optimizeCloudinaryImage(src, width = 1200) {
  const uploadPath = "/image/upload/";

  if (
    typeof src !== "string" ||
    !src.includes("res.cloudinary.com") ||
    !src.includes(uploadPath)
  ) {
    return src;
  }

  const uploadIndex = src.indexOf(uploadPath);
  const pathAfterUpload = src.slice(uploadIndex + uploadPath.length);
  const firstPathSegment = pathAfterUpload.split("/")[0];

  if (
    firstPathSegment.includes("f_auto") ||
    firstPathSegment.includes("q_auto")
  ) {
    return src;
  }

  return src.replace(
    uploadPath,
    `${uploadPath}f_auto,q_auto,w_${width},c_limit/`,
  );
}
