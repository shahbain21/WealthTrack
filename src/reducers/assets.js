// assetsSlice.js

import { createSlice, nanoid } from "@reduxjs/toolkit";

export const ASSET_TYPES = [
  "real_estate",
  "stocks",
  "crypto_currency",
  "precious_metal",
  "other",
];

const emptyPortfolio = () =>
  Object.fromEntries(ASSET_TYPES.map((type) => [type, []]));

// Shared, never-mutated value for users with no assets yet, so selectors
// return the same object each time.
const EMPTY_PORTFOLIO = Object.freeze(emptyPortfolio());

const assetsSlice = createSlice({
  name: "assets",
  initialState: {
    // Each user's assets, keyed by username, then by asset type.
    byUser: {},
    deletedAssets: [],
  },
  reducers: {
    addAsset: {
      reducer: (state, action) => {
        const { owner, assetType } = action.payload;
        if (!ASSET_TYPES.includes(assetType)) return;

        if (!state.byUser[owner]) state.byUser[owner] = emptyPortfolio();
        state.byUser[owner][assetType].push(action.payload);
      },
      // Every asset gets its own id, so two assets can share a name.
      prepare: (asset) => ({
        payload: {
          ...asset,
          id: nanoid(),
          value: Number(asset.value),
          purchasePrice: Number(asset.purchasePrice),
        },
      }),
    },

    updateAsset: (state, action) => {
      const { id, owner, assetType } = action.payload;
      const category = state.byUser[owner]?.[assetType];
      const index = category?.findIndex((asset) => asset.id === id) ?? -1;

      if (index !== -1) {
        category[index] = { ...action.payload };
      }
    },

    deleteAsset: (state, action) => {
      const { id, owner, assetType } = action.payload;
      const category = state.byUser[owner]?.[assetType];
      const index = category?.findIndex((asset) => asset.id === id) ?? -1;

      if (index !== -1) {
        const [deletedAsset] = category.splice(index, 1);
        state.deletedAssets.push(deletedAsset);
      }
    },

    undoDelete: (state) => {
      // Restore the last deleted asset to its owner's portfolio.
      const asset = state.deletedAssets.pop();
      if (asset) {
        const { owner, assetType } = asset;
        if (!state.byUser[owner]) state.byUser[owner] = emptyPortfolio();
        state.byUser[owner][assetType].push(asset);
      }
    },

    deleteUserAssets: (state, action) => {
      const owner = action.payload;
      delete state.byUser[owner];
      state.deletedAssets = state.deletedAssets.filter(
        (asset) => asset.owner !== owner
      );
    },
  },
});

// The logged-in user's assets, by asset type.
export const selectUserAssets = (state) =>
  state.assets.byUser[state.auth.username] ?? EMPTY_PORTFOLIO;

export const {
  addAsset,
  updateAsset,
  deleteAsset,
  undoDelete,
  deleteUserAssets,
} = assetsSlice.actions;

export default assetsSlice.reducer;
