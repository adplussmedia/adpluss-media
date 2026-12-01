import { createSlice } from '@reduxjs/toolkit';

const uiSlice = createSlice({
  name: 'ui',
  initialState: { loading: false, menuOpen: false },
  reducers: {
    setLoading: (state, action) => { state.loading = action.payload; },
    toggleMenu: (state) => { state.menuOpen = !state.menuOpen; },
    closeMenu: (state) => { state.menuOpen = false; },
  },
});

export const { setLoading, toggleMenu, closeMenu } = uiSlice.actions;
export default uiSlice.reducer;
