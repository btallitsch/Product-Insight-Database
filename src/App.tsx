import React, { useState, useCallback } from 'react';
import { Insight, InsightFormData } from '@/types/insight';
import { useInsights } from '@/hooks/useInsights';
import { useFilters } from '@/hooks/useFilters';
import { Header } from '@/components/layout/Header';
import { Sidebar } from '@/components/layout/Sidebar';
import { FilterBar } from '@/components/filters/FilterBar';
import { InsightList } from '@/components/insights/InsightList';
import { InsightDetail } from '@/components/insights/InsightDetail';
import { InsightForm } from '@/components/insights/InsightForm';
import { Modal } from '@/components/ui/Modal';
import '@/styles/index.css';

type ModalMode = 'none' | 'add' | 'view' | 'edit';

const App: React.FC = () => {
  const { insights, addInsight, updateInsight, deleteInsight, getInsightById } =
    useInsights();

  const {
    filters,
    filteredInsights,
    setSearch,
    setCategory,
    setConfidence,
    setSource,
    setSortBy,
    resetFilters,
    activeFilterCount,
  } = useFilters(insights);

  const [modalMode, setModalMode] = useState<ModalMode>('none');
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const selectedInsight: Insight | undefined = selectedId
    ? getInsightById(selectedId)
    : undefined;

  // ── Event Handlers ──────────────────────────────────────────────────────────

  const handleSelectInsight = useCallback((id: string) => {
    setSelectedId(id);
    setModalMode('view');
  }, []);

  const handleAddInsight = useCallback(() => {
    setSelectedId(null);
    setModalMode('add');
  }, []);

  const handleEditInsight = useCallback(() => {
    setModalMode('edit');
  }, []);

  const handleFormSubmit = useCallback(
    (data: InsightFormData) => {
      if (modalMode === 'add') {
        addInsight(data);
      } else if (modalMode === 'edit' && selectedId) {
        updateInsight(selectedId, data);
      }
      setModalMode('none');
      setSelectedId(null);
    },
    [modalMode, selectedId, addInsight, updateInsight]
  );

  const handleDeleteInsight = useCallback(() => {
    if (selectedId) {
      deleteInsight(selectedId);
      setModalMode('none');
      setSelectedId(null);
    }
  }, [selectedId, deleteInsight]);

  const handleCloseModal = useCallback(() => {
    setModalMode('none');
    setSelectedId(null);
  }, []);

  // ── Render ──────────────────────────────────────────────────────────────────

  const modalTitle =
    modalMode === 'add'
      ? 'New Insight'
      : modalMode === 'edit'
      ? 'Edit Insight'
      : selectedInsight?.title ?? 'Insight';

  return (
    <div className="app">
      <Header
        totalCount={insights.length}
        filteredCount={filteredInsights.length}
        onAddInsight={handleAddInsight}
      />

      <div className="app__body">
        <Sidebar insights={insights} />

        <main className="app__main">
          <FilterBar
            filters={filters}
            activeFilterCount={activeFilterCount}
            onSearch={setSearch}
            onCategory={setCategory}
            onConfidence={setConfidence}
            onSource={setSource}
            onSortBy={setSortBy}
            onReset={resetFilters}
          />

          <InsightList
            insights={filteredInsights}
            onSelectInsight={handleSelectInsight}
          />
        </main>
      </div>

      {/* ── Modals ── */}
      <Modal
        isOpen={modalMode === 'view' && !!selectedInsight}
        onClose={handleCloseModal}
        title={selectedInsight?.title ?? ''}
        width="xl"
      >
        {selectedInsight && (
          <InsightDetail
            insight={selectedInsight}
            onEdit={handleEditInsight}
            onDelete={handleDeleteInsight}
          />
        )}
      </Modal>

      <Modal
        isOpen={modalMode === 'add' || modalMode === 'edit'}
        onClose={handleCloseModal}
        title={modalTitle}
        width="xl"
      >
        <InsightForm
          initialData={modalMode === 'edit' ? selectedInsight : undefined}
          onSubmit={handleFormSubmit}
          onCancel={handleCloseModal}
        />
      </Modal>
    </div>
  );
};

export default App;
