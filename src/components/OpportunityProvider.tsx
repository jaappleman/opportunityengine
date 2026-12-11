
"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import {
  opportunities as initialOpportunities,
  type Opportunity,
  type VerificationStatus,
} from "@/lib/opportunities";

interface OpportunityContextType {
  opportunities: Opportunity[];
  isLoaded: boolean;
  verificationHistory: VerificationHistoryEntry[];
  updateVerificationStatus: (
    id: number,
    status: VerificationStatus
  ) => void;
  toggleFeatured: (id: number) => void;
  updateOpportunity: (
    id: number,
    updates: Partial<Opportunity>
  ) => void;
  addOpportunity: (
    opportunity: Omit<Opportunity, "id">
  ) => void;
}

const OpportunityContext =
  createContext<OpportunityContextType | undefined>(undefined);

const STORAGE_KEY = "opportunity-engine-data";

const HISTORY_STORAGE_KEY = "opportunity-engine-history";

interface VerificationHistoryEntry {
  id: string;
  opportunityId: number;
  opportunityName: string;
  previousStatus: VerificationStatus;
  newStatus: VerificationStatus;
  changedAt: string;
}

export function OpportunityProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [opportunities, setOpportunities] =
    useState<Opportunity[]>(initialOpportunities);

  const [isLoaded, setIsLoaded] = useState(false);
  const [verificationHistory, setVerificationHistory] =
    useState<VerificationHistoryEntry[]>([]);
  const [historyLoaded, setHistoryLoaded] = useState(false);

  // Load saved verification history from browser storage
  useEffect(() => {
    try {
      const savedHistory = localStorage.getItem(
        HISTORY_STORAGE_KEY
      );

      if (savedHistory) {
        const parsedHistory: unknown = JSON.parse(savedHistory);

        if (Array.isArray(parsedHistory)) {
          setVerificationHistory(
            parsedHistory as VerificationHistoryEntry[]
          );
        }
      }
    } catch (error) {
      console.error(
        "Unable to load verification history:",
        error
      );
    } finally {
      setHistoryLoaded(true);
    }
  }, []);

  // Load saved opportunities from browser storage
  useEffect(() => {
    try {
      const savedData = localStorage.getItem(STORAGE_KEY);

      if (savedData) {
        const parsedData: unknown = JSON.parse(savedData);

        if (Array.isArray(parsedData)) {
          setOpportunities(parsedData as Opportunity[]);
        }
      }
    } catch (error) {
      console.error("Unable to load saved opportunities:", error);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  // Save verification history whenever it changes
  useEffect(() => {
    if (!historyLoaded) return;

    try {
      localStorage.setItem(
        HISTORY_STORAGE_KEY,
        JSON.stringify(verificationHistory)
      );
    } catch (error) {
      console.error(
        "Unable to save verification history:",
        error
      );
    }
  }, [verificationHistory, historyLoaded]);

  // Save opportunities whenever they change
  useEffect(() => {
    if (!isLoaded) return;

    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(opportunities)
      );
    } catch (error) {
      console.error("Unable to save opportunities:", error);
    }
  }, [opportunities, isLoaded]);

  // Update verification status and record history
  function updateVerificationStatus(
    id: number,
    status: VerificationStatus
  ) {
    const opportunity = opportunities.find(
      (item) => item.id === id
    );

    if (!opportunity || opportunity.verificationStatus === status) {
      return;
    }

    const historyEntry: VerificationHistoryEntry = {
      id: crypto.randomUUID(),
      opportunityId: id,
      opportunityName: opportunity.name,
      previousStatus: opportunity.verificationStatus,
      newStatus: status,
      changedAt: new Date().toISOString(),
    };

    setVerificationHistory((current) => [
      historyEntry,
      ...current,
    ]);

    setOpportunities((current) =>
      current.map((item) =>
        item.id === id
          ? {
              ...item,
              verificationStatus: status,
              lastVerifiedAt:
                status === "Verified"
                  ? new Date().toISOString()
                  : item.lastVerifiedAt,
            }
          : item
      )
    );
  }

  // Toggle featured status
  function toggleFeatured(id: number) {
    setOpportunities((current) =>
      current.map((opportunity) =>
        opportunity.id === id
          ? {
              ...opportunity,
              featured: !opportunity.featured,
            }
          : opportunity
      )
    );
  }

  // Update opportunity information and record status changes
  function updateOpportunity(
    id: number,
    updates: Partial<Opportunity>
  ) {
    const opportunity = opportunities.find(
      (item) => item.id === id
    );

    if (
      opportunity &&
      updates.verificationStatus &&
      updates.verificationStatus !== opportunity.verificationStatus
    ) {
      const historyEntry: VerificationHistoryEntry = {
        id: crypto.randomUUID(),
        opportunityId: id,
        opportunityName: updates.name ?? opportunity.name,
        previousStatus: opportunity.verificationStatus,
        newStatus: updates.verificationStatus,
        changedAt: new Date().toISOString(),
      };

      setVerificationHistory((current) => [
        historyEntry,
        ...current,
      ]);
    }

    setOpportunities((current) =>
      current.map((item) =>
        item.id === id
          ? {
              ...item,
              ...updates,
            }
          : item
      )
    );
  }

  // Add a new opportunity
  function addOpportunity(
    opportunity: Omit<Opportunity, "id">
  ) {
    const newOpportunity: Opportunity = {
      ...opportunity,
      id:
        opportunities.length > 0
          ? Math.max(...opportunities.map((item) => item.id)) + 1
          : 1,
    };

    setOpportunities((current) => [
      ...current,
      newOpportunity,
    ]);
  }

  return (
    <OpportunityContext.Provider
      value={{
        opportunities,
        isLoaded,
        verificationHistory,
        updateVerificationStatus,
        toggleFeatured,
        updateOpportunity,
        addOpportunity,
      }}
    >
      {children}
    </OpportunityContext.Provider>
  );
}

// Access the shared opportunity data
export function useOpportunities() {
  const context = useContext(OpportunityContext);

  if (!context) {
    throw new Error(
      "useOpportunities must be used inside OpportunityProvider."
    );
  }

  return context;
}
