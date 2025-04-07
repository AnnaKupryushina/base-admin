import { createSelector } from '@reduxjs/toolkit';

import { StateSchema } from 'app/providers/StoreProvider/config/StateSchema';

import { PageAble } from './types/PageAble';

const initial: PageAble = {
  pageable: {
    pageNumber: 1,
    pageSize: 1,
    sort: {
      empty: false,
      unsorted: false,
      sorted: false,
    },
    offset: 0,
    paged: false,
    unpaged: false,
  },
  totalPages: 1,
  totalElements: 1,
  last: false,
  size: 1,
  number: 1,
  sort: {
    empty: false,
    unsorted: false,
    sorted: false,
  },
  numberOfElements: 1,
  first: false,
  empty: false,
};

export const getPagination = createSelector(
  (state: StateSchema) => state.pagination.data,
  state => state ?? { ...initial },
);
