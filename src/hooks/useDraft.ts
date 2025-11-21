import { useState, useCallback, useEffect } from "react";
import type { EmailData } from "@/types/email";

const DRAFTS_STORAGE_KEY = "email_drafts";
const CURRENT_DRAFT_KEY = "current_draft";

export function useDraft() {
  const [drafts, setDrafts] = useState<EmailData[]>([]);
  const [currentDraft, setCurrentDraft] = useState<EmailData | null>(null);

  // Load drafts from localStorage
  useEffect(() => {
    const savedDrafts = localStorage.getItem(DRAFTS_STORAGE_KEY);
    const savedCurrent = localStorage.getItem(CURRENT_DRAFT_KEY);

    if (savedDrafts) {
      try {
        setDrafts(JSON.parse(savedDrafts));
      } catch (e) {
        console.error("Failed to load drafts:", e);
      }
    }

    if (savedCurrent) {
      try {
        setCurrentDraft(JSON.parse(savedCurrent));
      } catch (e) {
        console.error("Failed to load current draft:", e);
      }
    }
  }, []);

  const saveDraft = useCallback((email: EmailData) => {
    const draftToSave = {
      ...email,
      timestamp: Date.now(),
    };

    setCurrentDraft(draftToSave);
    localStorage.setItem(CURRENT_DRAFT_KEY, JSON.stringify(draftToSave));

    // Update draft in list or add new
    setDrafts((prev) => {
      const existingIndex = prev.findIndex((d) => d.id === email.id);
      let updated: EmailData[];

      if (existingIndex >= 0) {
        updated = [...prev];
        updated[existingIndex] = draftToSave;
      } else {
        updated = [draftToSave, ...prev];
      }

      localStorage.setItem(DRAFTS_STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });
  }, []);

  const loadDraft = useCallback((id: string) => {
    const draft = drafts.find((d) => d.id === id);
    if (draft) {
      setCurrentDraft(draft);
      localStorage.setItem(CURRENT_DRAFT_KEY, JSON.stringify(draft));
      return draft;
    }
    return null;
  }, [drafts]);

  const deleteDraft = useCallback((id: string) => {
    setDrafts((prev) => {
      const updated = prev.filter((d) => d.id !== id);
      localStorage.setItem(DRAFTS_STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });

    if (currentDraft?.id === id) {
      setCurrentDraft(null);
      localStorage.removeItem(CURRENT_DRAFT_KEY);
    }
  }, [currentDraft]);

  const clearAll = useCallback(() => {
    setDrafts([]);
    setCurrentDraft(null);
    localStorage.removeItem(DRAFTS_STORAGE_KEY);
    localStorage.removeItem(CURRENT_DRAFT_KEY);
  }, []);

  return {
    drafts,
    currentDraft,
    saveDraft,
    loadDraft,
    deleteDraft,
    clearAll,
  };
}
