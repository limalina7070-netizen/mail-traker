
import type { TrackedEmail, NewTrackedEmail } from '../types';

const STORAGE_KEY = 'trackedEmails';
const MOCK_API_BASE_URL = 'https://api.yourdomain.com/track'; // Placeholder for the actual tracking server

const getTrackedEmails = (): TrackedEmail[] => {
  try {
    const emailsJson = localStorage.getItem(STORAGE_KEY);
    if (!emailsJson) return [];
    const emails: TrackedEmail[] = JSON.parse(emailsJson);
    // Sort by creation date, newest first
    return emails.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  } catch (error) {
    console.error("Failed to parse tracked emails from localStorage", error);
    return [];
  }
};

const saveTrackedEmails = (emails: TrackedEmail[]): void => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(emails));
};

const addTrackedEmail = (emailData: NewTrackedEmail): TrackedEmail => {
  const emails = getTrackedEmails();
  const newEmail: TrackedEmail = {
    ...emailData,
    id: crypto.randomUUID(),
    isOpened: false,
    openedAt: null,
    createdAt: new Date().toISOString(),
    pixelUrl: `${MOCK_API_BASE_URL}?id=${crypto.randomUUID()}`
  };
  const updatedEmails = [newEmail, ...emails];
  saveTrackedEmails(updatedEmails);
  return newEmail;
};

const updateEmailStatus = (id: string): TrackedEmail | null => {
  const emails = getTrackedEmails();
  const emailIndex = emails.findIndex(email => email.id === id);
  if (emailIndex > -1 && !emails[emailIndex].isOpened) {
    const updatedEmail = {
      ...emails[emailIndex],
      isOpened: true,
      openedAt: new Date().toISOString(),
    };
    emails[emailIndex] = updatedEmail;
    saveTrackedEmails(emails);
    return updatedEmail;
  }
  return null;
};

export { getTrackedEmails, addTrackedEmail, updateEmailStatus };
