export interface DriveFolder {
  id: string;
  name: string;
  modifiedTime: string;
  shared: boolean;
  thumbnailLink?: string;
}

export interface DriveImage {
  id: string;
  name: string;
  mimeType: string;
  createdTime: string;
  modifiedTime: string;
  size?: string;
  imageMediaMetadata?: {
    width?: number;
    height?: number;
    rotation?: number;
  };
}
