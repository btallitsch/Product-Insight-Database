import React, { useState, useEffect } from 'react';
import {
  Insight,
  InsightFormData,
  InsightCategory,
  InsightSource,
  ConfidenceLevel,
  CATEGORY_LABELS,
  SOURCE_LABELS,
  CONFIDENCE_LABELS,
} from '@/types/insight';
import { Button } from '@/components/ui/Button';

interface InsightFormProps {
  initialData?: Insight;
  onSubmit: (data: InsightFormData) => void;
  onCancel: () => void;
}

const EMPTY_FORM: InsightFormData = {
  title: '',
  observation: '',
  category: 'pain_point',
  confidence: 'low',
  evidenceDescription: '',
  evidenceSourceType: 'customer_interview',
  evidenceCount: '',
  evidenceDate: new Date().toISOString().split('T')[0],
  evidenceLink: '',
  tags: '',
  author: '',
};

function insightToFormData(insight: Insight): InsightFormData {
  const ev = insight.evidence[0];
  return {
    title: insight.title,
    observation: insight.observation,
    category: insight.category,
    confidence: insight.confidence,
    evidenceDescription: ev?.description ?? '',
    evidenceSourceType: ev?.sourceType ?? 'customer_interview',
    evidenceCount: ev?.count?.toString() ?? '',
    evidenceDate: ev?.date ?? new Date().toISOString().split('T')[0],
    evidenceLink: ev?.link ?? '',
    tags: insight.tags.join(', '),
    author: insight.author ?? '',
  };
}

export const InsightForm: React.FC<InsightFormProps> = ({
  initialData,
  onSubmit,
  onCancel,
}) => {
  const [form, setForm] = useState<InsightFormData>(
    initialData ? insightToFormData(initialData) : EMPTY_FORM
  );
  const [errors, setErrors] = useState<Partial<Record<keyof InsightFormData, string>>>({});

  useEffect(() => {
    setForm(initialData ? insightToFormData(initialData) : EMPTY_FORM);
    setErrors({});
  }, [initialData]);

  const set = (field: keyof InsightFormData) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof InsightFormData, string>> = {};
    if (!form.title.trim()) newErrors.title = 'Title is required';
    if (!form.observation.trim()) newErrors.observation = 'Observation is required';
    if (!form.evidenceDescription.trim())
      newErrors.evidenceDescription = 'At least one piece of evidence is required';
    if (!form.evidenceDate) newErrors.evidenceDate = 'Evidence date is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) onSubmit(form);
  };

  return (
    <form className="insight-form" onSubmit={handleSubmit} noValidate>
      {/* ── Insight Core ── */}
      <fieldset className="insight-form__fieldset">
        <legend className="insight-form__legend">Insight</legend>

        <div className="insight-form__field">
          <label className="insight-form__label" htmlFor="title">
            Title <span className="insight-form__required">*</span>
          </label>
          <input
            id="title"
            className={`insight-form__input ${errors.title ? 'insight-form__input--error' : ''}`}
            type="text"
            placeholder="One-line summary of the insight"
            value={form.title}
            onChange={set('title')}
          />
          {errors.title && <p className="insight-form__error">{errors.title}</p>}
        </div>

        <div className="insight-form__field">
          <label className="insight-form__label" htmlFor="observation">
            Observation <span className="insight-form__required">*</span>
          </label>
          <textarea
            id="observation"
            className={`insight-form__textarea ${errors.observation ? 'insight-form__input--error' : ''}`}
            placeholder="Describe what you observed. Be specific and objective."
            rows={4}
            value={form.observation}
            onChange={set('observation')}
          />
          {errors.observation && (
            <p className="insight-form__error">{errors.observation}</p>
          )}
        </div>

        <div className="insight-form__row">
          <div className="insight-form__field">
            <label className="insight-form__label" htmlFor="category">
              Category
            </label>
            <select
              id="category"
              className="insight-form__select"
              value={form.category}
              onChange={set('category')}
            >
              {Object.entries(CATEGORY_LABELS).map(([key, label]) => (
                <option key={key} value={key}>
                  {label}
                </option>
              ))}
            </select>
          </div>

          <div className="insight-form__field">
            <label className="insight-form__label" htmlFor="confidence">
              Confidence Level
            </label>
            <select
              id="confidence"
              className="insight-form__select"
              value={form.confidence}
              onChange={set('confidence')}
            >
              {Object.entries(CONFIDENCE_LABELS).map(([key, label]) => (
                <option key={key} value={key}>
                  {label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </fieldset>

      {/* ── Evidence ── */}
      <fieldset className="insight-form__fieldset">
        <legend className="insight-form__legend">Supporting Evidence</legend>

        <div className="insight-form__field">
          <label className="insight-form__label" htmlFor="evidenceDescription">
            Description <span className="insight-form__required">*</span>
          </label>
          <textarea
            id="evidenceDescription"
            className={`insight-form__textarea ${errors.evidenceDescription ? 'insight-form__input--error' : ''}`}
            placeholder="What evidence supports this insight? Include specific numbers where possible."
            rows={3}
            value={form.evidenceDescription}
            onChange={set('evidenceDescription')}
          />
          {errors.evidenceDescription && (
            <p className="insight-form__error">{errors.evidenceDescription}</p>
          )}
        </div>

        <div className="insight-form__row">
          <div className="insight-form__field">
            <label className="insight-form__label" htmlFor="evidenceSourceType">
              Source Type
            </label>
            <select
              id="evidenceSourceType"
              className="insight-form__select"
              value={form.evidenceSourceType}
              onChange={set('evidenceSourceType')}
            >
              {Object.entries(SOURCE_LABELS).map(([key, label]) => (
                <option key={key} value={key as InsightSource}>
                  {label}
                </option>
              ))}
            </select>
          </div>

          <div className="insight-form__field">
            <label className="insight-form__label" htmlFor="evidenceCount">
              Data Points (#)
            </label>
            <input
              id="evidenceCount"
              className="insight-form__input"
              type="number"
              min="1"
              placeholder="e.g. 12"
              value={form.evidenceCount}
              onChange={set('evidenceCount')}
            />
          </div>

          <div className="insight-form__field">
            <label className="insight-form__label" htmlFor="evidenceDate">
              Date <span className="insight-form__required">*</span>
            </label>
            <input
              id="evidenceDate"
              className={`insight-form__input ${errors.evidenceDate ? 'insight-form__input--error' : ''}`}
              type="date"
              value={form.evidenceDate}
              onChange={set('evidenceDate')}
            />
            {errors.evidenceDate && (
              <p className="insight-form__error">{errors.evidenceDate}</p>
            )}
          </div>
        </div>

        <div className="insight-form__field">
          <label className="insight-form__label" htmlFor="evidenceLink">
            Source Link (optional)
          </label>
          <input
            id="evidenceLink"
            className="insight-form__input"
            type="url"
            placeholder="https://…"
            value={form.evidenceLink}
            onChange={set('evidenceLink')}
          />
        </div>
      </fieldset>

      {/* ── Meta ── */}
      <fieldset className="insight-form__fieldset">
        <legend className="insight-form__legend">Metadata</legend>
        <div className="insight-form__row">
          <div className="insight-form__field">
            <label className="insight-form__label" htmlFor="tags">
              Tags (comma-separated)
            </label>
            <input
              id="tags"
              className="insight-form__input"
              type="text"
              placeholder="onboarding, drop-off, billing"
              value={form.tags}
              onChange={set('tags')}
            />
          </div>
          <div className="insight-form__field">
            <label className="insight-form__label" htmlFor="author">
              Author
            </label>
            <input
              id="author"
              className="insight-form__input"
              type="text"
              placeholder="Your name"
              value={form.author}
              onChange={set('author')}
            />
          </div>
        </div>
      </fieldset>

      <div className="insight-form__actions">
        <Button type="submit" variant="primary" size="lg">
          {initialData ? 'Save Changes' : 'Add Insight'}
        </Button>
        <Button type="button" variant="ghost" size="lg" onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </form>
  );
};
