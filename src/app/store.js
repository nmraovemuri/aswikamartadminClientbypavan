import { configureStore } from '@reduxjs/toolkit'
import { setupListeners } from '@reduxjs/toolkit/query';
import userReducer from '../features/user/userSlice';
import { userApi } from '../services/userApi';
import { categoriesApi } from 'src/services/categoriesApi';
import { subcategoriesApi } from 'src/services/subcategoriesApi';
import { productsApi } from 'src/services/productsApi';
import { customerApi } from 'src/services/customerApi';
import { ordersApi } from 'src/services/ordersApi';

export const store = configureStore({
  reducer: {
    user:userReducer,
    [userApi.reducerPath]:userApi.reducer,
    [categoriesApi.reducerPath]:categoriesApi.reducer,
    [subcategoriesApi.reducerPath]:subcategoriesApi.reducer,
    [productsApi.reducerPath]:productsApi.reducer,
    [customerApi.reducerPath]:customerApi.reducer,
    [ordersApi.reducerPath]:ordersApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware()
      .concat(userApi.middleware)
      .concat(categoriesApi.middleware)
      .concat(subcategoriesApi.middleware)
      .concat(productsApi.middleware)
      .concat(customerApi.middleware)
      .concat(ordersApi.middleware)
})

setupListeners(store.dispatch);