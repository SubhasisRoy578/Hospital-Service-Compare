import { configureStore, createSlice, PayloadAction } from '@reduxjs/toolkit';

type SearchState = {
  serviceType: string;
  location: string;
};

const searchSlice = createSlice({
  name: 'search',
  initialState: { serviceType: 'MRI', location: '' } as SearchState,
  reducers: {
    setServiceType(state, action: PayloadAction<string>) {
      state.serviceType = action.payload;
    },
    setLocation(state, action: PayloadAction<string>) {
      state.location = action.payload;
    }
  }
});

export const { setServiceType, setLocation } = searchSlice.actions;

export const store = configureStore({
  reducer: {
    search: searchSlice.reducer
  }
});

export type RootState = ReturnType<typeof store.getState>;

