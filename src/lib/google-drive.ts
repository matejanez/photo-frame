import { google } from "googleapis";

function getDriveClient(accessToken: string) {
  const auth = new google.auth.OAuth2();
  auth.setCredentials({ access_token: accessToken });
  return google.drive({ version: "v3", auth });
}

const IMAGE_MIME_TYPES = [
  "image/jpeg",
  "image/png",
  "image/gif",
  "image/webp",
  "image/bmp",
  "image/heic",
  "image/heif",
];

const IMAGE_QUERY = IMAGE_MIME_TYPES.map((m) => `mimeType='${m}'`).join(
  " or "
);

export async function listFolders(
  accessToken: string,
  type: "my" | "shared" = "my"
) {
  const drive = getDriveClient(accessToken);

  const query =
    type === "shared"
      ? "mimeType='application/vnd.google-apps.folder' and sharedWithMe=true and trashed=false"
      : "mimeType='application/vnd.google-apps.folder' and 'me' in owners and trashed=false";

  const res = await drive.files.list({
    q: query,
    fields: "files(id, name, modifiedTime, shared, thumbnailLink)",
    orderBy: "modifiedTime desc",
    pageSize: 100,
  });

  return res.data.files ?? [];
}

export async function listImages(
  accessToken: string,
  folderId: string,
  pageToken?: string
) {
  const drive = getDriveClient(accessToken);

  const res = await drive.files.list({
    q: `'${folderId}' in parents and (${IMAGE_QUERY}) and trashed=false`,
    fields:
      "nextPageToken, files(id, name, mimeType, createdTime, modifiedTime, size, imageMediaMetadata(width, height, rotation))",
    orderBy: "createdTime desc",
    pageSize: 1000,
    pageToken,
  });

  return {
    files: res.data.files ?? [],
    nextPageToken: res.data.nextPageToken,
  };
}

export async function getImageStream(accessToken: string, fileId: string) {
  const drive = getDriveClient(accessToken);

  const res = await drive.files.get(
    { fileId, alt: "media" },
    { responseType: "stream" }
  );

  return {
    stream: res.data as unknown as ReadableStream,
    headers: res.headers,
  };
}

export async function getImageMetadata(accessToken: string, fileId: string) {
  const drive = getDriveClient(accessToken);

  const res = await drive.files.get({
    fileId,
    fields: "id, name, mimeType, size",
  });

  return res.data;
}
