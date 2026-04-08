export interface FileRepository {
  uploadProductImages(imageFiles: File[]): Promise<string[]>;
}
