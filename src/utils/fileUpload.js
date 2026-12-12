export const MAX_CLIENT_FILE_BYTES = 2 * 1024 * 1024;

export const ALLOWED_FILE_EXTENSIONS = ['pdf', 'doc', 'docx', 'jpg', 'jpeg', 'png', 'webp'];

const EXT_TO_MIME = {
  pdf: 'application/pdf',
  doc: 'application/msword',
  docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  png: 'image/png',
  webp: 'image/webp',
};

const readAsDataUrl = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error('Could not read file contents.'));
    reader.readAsDataURL(file);
  });

/**
 * Upload a browser File to /api/uploads and return sanitized backend file metadata.
 */
export async function uploadFileToApi(file, { apiBase, category = 'general', visibility = 'private' }) {
  if (!file) return null;
  if (file.size > MAX_CLIENT_FILE_BYTES) {
    throw new Error('File must be 2 MB or smaller.');
  }

  const ext = String(file.name.split('.').pop() || '').toLowerCase();
  const mimeType = (file.type || EXT_TO_MIME[ext] || '').toLowerCase();
  if (!mimeType || !Object.values(EXT_TO_MIME).includes(mimeType)) {
    throw new Error('Unsupported format. Please upload PDF, DOC, DOCX, JPG, PNG, or WEBP.');
  }

  const dataBase64 = await readAsDataUrl(file);
  const res = await fetch(`${apiBase}/api/uploads`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      fileName: file.name,
      mimeType,
      category,
      visibility,
      dataBase64,
    }),
  });
  const data = await res.json();
  if (!res.ok || !data.file) {
    throw new Error(data.message || 'File upload failed.');
  }
  return data.file;
}
