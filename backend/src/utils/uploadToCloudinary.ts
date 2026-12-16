import cloudinary from "../config/cloudinary";
import { UploadApiResponse } from "cloudinary";

export const uploadToCloudinary = (
  file: Express.Multer.File,
  folder: string = "myapp_uploads",
): Promise<UploadApiResponse> => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder,
        resource_type: "image",
        transformation: [
          {
            quality: "auto",
            fetch_format: "auto",
          },
        ],
      },
      (error, result) => {
        if (error) return reject(error);

        if (!result) {
          return reject(new Error("Image upload failed"));
        }

        resolve(result);
      },
    );

    stream.end(file.buffer);
  });
};

export const uploadMultipleImages = async (
  files: Express.Multer.File[],
  folder: string = "products",
) => {
  const results = await Promise.all(
    files.map((file) => uploadToCloudinary(file, folder)),
  );

  return results.map((result) => ({
    url: result.secure_url,
    publicId: result.public_id,
  }));
};

export const deleteCloudinaryImage = async (publicId: string) => {
  return cloudinary.uploader.destroy(publicId);
};

export const deleteMultipleImages = async (publicIds: string[]) => {
  return Promise.all(publicIds.map(deleteCloudinaryImage));
};
