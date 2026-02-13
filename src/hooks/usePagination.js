import { useState, useCallback } from 'react';

const usePagination = (initialState = {}) => {
  const [pagination, setPagination] = useState({
    page: 0,
    size: 10,
    totalPages: 0,
    totalElements: 0,
    ...initialState
  });

  const setPage = useCallback((page) => {
    setPagination(prev => ({
      ...prev,
      page: Math.max(0, Math.min(page, prev.totalPages - 1))
    }));
  }, []);

  const setSize = useCallback((size) => {
    setPagination(prev => ({
      ...prev,
      size,
      page: 0 // Reset à la première page quand on change la taille
    }));
  }, []);

  const setTotal = useCallback((totalElements, totalPages = null) => {
    const calculatedTotalPages = totalPages || Math.ceil(totalElements / pagination.size);
    
    setPagination(prev => ({
      ...prev,
      totalElements,
      totalPages: calculatedTotalPages,
      page: Math.min(prev.page, calculatedTotalPages - 1)
    }));
  }, [pagination.size]);

  const nextPage = useCallback(() => {
    setPagination(prev => ({
      ...prev,
      page: Math.min(prev.page + 1, prev.totalPages - 1)
    }));
  }, []);

  const prevPage = useCallback(() => {
    setPagination(prev => ({
      ...prev,
      page: Math.max(prev.page - 1, 0)
    }));
  }, []);

  const goToFirstPage = useCallback(() => {
    setPagination(prev => ({
      ...prev,
      page: 0
    }));
  }, []);

  const goToLastPage = useCallback(() => {
    setPagination(prev => ({
      ...prev,
      page: Math.max(prev.totalPages - 1, 0)
    }));
  }, []);

  const reset = useCallback((newState = {}) => {
    setPagination({
      page: 0,
      size: 10,
      totalPages: 0,
      totalElements: 0,
      ...newState
    });
  }, []);

  return {
    ...pagination,
    setPage,
    setSize,
    setTotal,
    nextPage,
    prevPage,
    goToFirstPage,
    goToLastPage,
    reset
  };
};

export default usePagination;