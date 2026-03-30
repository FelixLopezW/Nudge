import { Router, Response } from 'express';
import {
  BlobServiceClient,
  BlobSASPermissions,
  generateBlobSASQueryParameters,
  StorageSharedKeyCredential,
} from '@azure/storage-blob';
import { requireAuth, AuthRequest } from '../middleware/auth';

const router = Router();

// Parse the connection string to get account name and key
// Why? We need these separately to generate SAS tokens
function parseConnectionString(conn: string) {
  const parts = Object.fromEntries(
    conn.split(';').map(part => {
      const idx = part.indexOf('=');
      return [part.slice(0, idx), part.slice(idx + 1)];
    })
  );
  return {
    accountName: parts['AccountName'],
    accountKey: parts['AccountKey'],
  };
}

// POST /api/upload/sas
// Returns a short-lived SAS URL the frontend uses to upload directly to Azure.
// The video never passes through our Express server — browser uploads straight to Azure.
router.post('/sas', requireAuth, async (req: AuthRequest, res: Response) => {
  const { filename, contentType } = req.body;

  if (!filename || !contentType) {
    res.status(400).json({ error: 'filename and contentType are required' });
    return;
  }

  const connectionString = process.env.AZURE_STORAGE_CONNECTION_STRING!;
  const containerName = process.env.AZURE_STORAGE_CONTAINER!;
  const { accountName, accountKey } = parseConnectionString(connectionString);

  // Unique blob name: userId/timestamp-filename
  const blobName = `${req.user!.uid}/${Date.now()}-${filename}`;

  const credential = new StorageSharedKeyCredential(accountName, accountKey);

  // SAS token valid for 60 minutes — chunked uploads on large files can take a while
  const expiresOn = new Date(Date.now() + 60 * 60 * 1000);

  const sasToken = generateBlobSASQueryParameters(
    {
      containerName,
      blobName,
      permissions: BlobSASPermissions.parse('cw'), // create + write only
      contentType,
      expiresOn,
    },
    credential
  ).toString();

  const blobServiceClient = BlobServiceClient.fromConnectionString(connectionString);
  const containerClient = blobServiceClient.getContainerClient(containerName);
  const blobClient = containerClient.getBlobClient(blobName);

  res.json({
    sasUrl: `${blobClient.url}?${sasToken}`,
    blobName,
    blobUrl: blobClient.url,
  });
});

export default router;
