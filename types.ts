
export interface TrackedEmail {
  id: string;
  recipient: string;
  subject: string;
  isOpened: boolean;
  openedAt: string | null;
  createdAt: string;
  pixelUrl: string;
}

export type NewTrackedEmail = Omit<TrackedEmail, 'id' | 'isOpened' | 'openedAt' | 'createdAt' | 'pixelUrl'>;
