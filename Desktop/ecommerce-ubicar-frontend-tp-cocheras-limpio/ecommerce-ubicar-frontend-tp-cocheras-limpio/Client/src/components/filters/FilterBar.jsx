import React from 'react'
import PriceFilter from './PriceFilter';
import SortFilter from './SortFilter';
import ClearFiltersButton from './ClearFilterButton';

const FilterBar = () => {
  return (
    <section className="flex flex-wrap items-center gap-3">
      <PriceFilter />

      <SortFilter />

      <ClearFiltersButton />
    </section>
  )
}

export default FilterBar;
