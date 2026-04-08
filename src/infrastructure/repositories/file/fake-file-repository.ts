import { FileRepository } from "@/domain/repositories/file/file-repository";
import { apiClient } from "@/infrastructure/http/api-client";

interface UploadImageResponseDto {
  location: string;
}

export class FakeFileRepository implements FileRepository {
  async uploadProductImages(imageFiles: File[]): Promise<string[]> {
    const uploadPromises = imageFiles.map(async (imageFile) => {
      const requestBody = new FormData();
      requestBody.append("file", imageFile);

      const uploadResponse = await apiClient<UploadImageResponseDto>("/files/upload", {
        method: "POST",
        body: requestBody,
      });

      return uploadResponse.location;
    });

    return Promise.all(uploadPromises);
  }
}
