import { useState, useCallback, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { Insight, InsightFormData, Evidence } from '@/types/insight';
import { loadInsights, saveInsights } from '@/utils/storage';

interface UseInsightsReturn {
  insights: Insight[];
  addInsight: (data: InsightFormData) => Insight;
  updateInsight: (id: string, data: InsightFormData) => void;
  deleteInsight: (id: string) => void;
  getInsightById: (id: string) => Insight | undefined;
}

export function useInsights(): UseInsightsReturn {
  const [insights, setInsights] = useState<Insight[]>(() => loadInsights());

  // Persist whenever insights change
  useEffect(() => {
    saveInsights(insights);
  }, [insights]);

  const addInsight = useCallback((data: InsightFormData): Insight => {
    const evidence: Evidence = {
      id: uuidv4(),
      description: data.evidenceDescription,
      sourceType: data.evidenceSourceType,
      count: data.evidenceCount ? parseInt(data.evidenceCount, 10) : undefined,
      date: data.evidenceDate,
      link: data.evidenceLink || undefined,
    };

    const newInsight: Insight = {
      id: uuidv4(),
      title: data.title.trim(),
      observation: data.observation.trim(),
      category: data.category,
      confidence: data.confidence,
      evidence: [evidence],
      tags: data.tags
        .split(',')
        .map((t) => t.trim().toLowerCase())
        .filter(Boolean),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      author: data.author.trim() || undefined,
    };

    setInsights((prev) => [newInsight, ...prev]);
    return newInsight;
  }, []);

  const updateInsight = useCallback((id: string, data: InsightFormData): void => {
    setInsights((prev) =>
      prev.map((insight) => {
        if (insight.id !== id) return insight;

        const updatedEvidence: Evidence = {
          id: insight.evidence[0]?.id ?? uuidv4(),
          description: data.evidenceDescription,
          sourceType: data.evidenceSourceType,
          count: data.evidenceCount ? parseInt(data.evidenceCount, 10) : undefined,
          date: data.evidenceDate,
          link: data.evidenceLink || undefined,
        };

        return {
          ...insight,
          title: data.title.trim(),
          observation: data.observation.trim(),
          category: data.category,
          confidence: data.confidence,
          evidence: [updatedEvidence, ...insight.evidence.slice(1)],
          tags: data.tags
            .split(',')
            .map((t) => t.trim().toLowerCase())
            .filter(Boolean),
          author: data.author.trim() || undefined,
          updatedAt: new Date().toISOString(),
        };
      })
    );
  }, []);

  const deleteInsight = useCallback((id: string): void => {
    setInsights((prev) => prev.filter((i) => i.id !== id));
  }, []);

  const getInsightById = useCallback(
    (id: string): Insight | undefined => {
      return insights.find((i) => i.id === id);
    },
    [insights]
  );

  return { insights, addInsight, updateInsight, deleteInsight, getInsightById };
}
