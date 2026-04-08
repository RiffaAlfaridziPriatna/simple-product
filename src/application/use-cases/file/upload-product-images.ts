import { FileRepository } from "@/domain/repositories/file/file-repository";

export class UploadProductImagesUseCase {
  constructor(private readonly fileRepository: FileRepository) {}

  execute(imageFiles: File[]): Promise<string[]> {
    return this.fileRepository.uploadProductImages(imageFiles);
  }
}
