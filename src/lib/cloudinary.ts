import { v2 as cloudinary } from "cloudinary";
cloudinary.config({ cloud_name: process.env.CLOUDINARY_CLOUD_NAME, api_key: process.env.CLOUDINARY_API_KEY, api_secret: process.env.CLOUDINARY_API_SECRET, secure: true });
export { cloudinary };
// ref format: resourceType|deliveryType|publicId  (stored in DB; never a public URL for private files)
export function signedUrl(ref: string) {
  const [rt, type, ...rest] = ref.split("|");
  return cloudinary.url(rest.join("|"), { resource_type: rt as any, type, sign_url: true, secure: true });
}
