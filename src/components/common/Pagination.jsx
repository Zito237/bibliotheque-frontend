import React from 'react';
import { FiChevronLeft, FiChevronRight, FiChevronsLeft, FiChevronsRight } from 'react-icons/fi';
import './pagination.css';

const Pagination = ({
  currentPage,
  totalPages,
  totalItems,
  itemsPerPage,
  onPageChange,
  showInfo = true,
  showFirstLast = true,
  showPrevNext = true,
  maxVisiblePages = 5
}) => {
  if (totalPages <= 1) return null;

  const handlePageChange = (page) => {
    if (page >= 0 && page < totalPages) {
      onPageChange(page);
    }
  };

  const getVisiblePages = () => {
    const half = Math.floor(maxVisiblePages / 2);
    let start = Math.max(currentPage - half, 0);
    let end = Math.min(start + maxVisiblePages, totalPages);

    if (end - start < maxVisiblePages) {
      start = Math.max(end - maxVisiblePages, 0);
    }

    return Array.from({ length: end - start }, (_, i) => start + i);
  };

  const visiblePages = getVisiblePages();

  return (
    <div className="pagination-container">
      {showInfo && (
        <div className="pagination-info">
          Affichage de {(currentPage * itemsPerPage) + 1} à{' '}
          {Math.min((currentPage + 1) * itemsPerPage, totalItems)} sur {totalItems} éléments
        </div>
      )}

      <nav className="pagination">
        <ul className="pagination-list">
          {showFirstLast && (
            <li>
              <button
                onClick={() => handlePageChange(0)}
                disabled={currentPage === 0}
                className="pagination-btn first"
                title="Première page"
              >
                <FiChevronsLeft />
              </button>
            </li>
          )}

          {showPrevNext && (
            <li>
              <button
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 0}
                className="pagination-btn prev"
                title="Page précédente"
              >
                <FiChevronLeft />
              </button>
            </li>
          )}

          {visiblePages[0] > 0 && (
            <li className="pagination-ellipsis">...</li>
          )}

          {visiblePages.map((page) => (
            <li key={page}>
              <button
                onClick={() => handlePageChange(page)}
                className={`pagination-btn ${currentPage === page ? 'active' : ''}`}
              >
                {page + 1}
              </button>
            </li>
          ))}

          {visiblePages[visiblePages.length - 1] < totalPages - 1 && (
            <li className="pagination-ellipsis">...</li>
          )}

          {showPrevNext && (
            <li>
              <button
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages - 1}
                className="pagination-btn next"
                title="Page suivante"
              >
                <FiChevronRight />
              </button>
            </li>
          )}

          {showFirstLast && (
            <li>
              <button
                onClick={() => handlePageChange(totalPages - 1)}
                disabled={currentPage === totalPages - 1}
                className="pagination-btn last"
                title="Dernière page"
              >
                <FiChevronsRight />
              </button>
            </li>
          )}
        </ul>
      </nav>

      <div className="pagination-select">
        <select
          value={itemsPerPage}
          onChange={(e) => onPageChange(0, parseInt(e.target.value))}
          className="page-size-select"
        >
          <option value="10">10 / page</option>
          <option value="25">25 / page</option>
          <option value="50">50 / page</option>
          <option value="100">100 / page</option>
        </select>
      </div>
    </div>
  );
};

export default Pagination;