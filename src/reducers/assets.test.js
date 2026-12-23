import { configureStore } from "@reduxjs/toolkit";
import assetsReducer, {
  addAsset,
  updateAsset,
  deleteAsset,
  undoDelete,
  deleteUserAssets,
  selectUserAssets,
} from "./assets";
import authReducer from "./auth";
import { createUser, deleteUser, loginSuccess } from "../Actions/auth";
import { cleanName } from "../Helper/namers";

const makeStore = () =>
  configureStore({ reducer: { assets: assetsReducer, auth: authReducer } });

const stock = (owner, name, value = 100) => ({
  owner,
  name,
  assetType: "stocks",
  value,
  purchasePrice: 50,
  purchaseDate: "",
  notes: "",
});

const assetsOf = (store, username) => {
  store.dispatch(loginSuccess(username));
  return selectUserAssets(store.getState());
};

test("adding an asset with no type is ignored instead of crashing", () => {
  const store = makeStore();
  expect(() =>
    store.dispatch(addAsset({ ...stock("ann", "AAPL"), assetType: "" }))
  ).not.toThrow();
  expect(assetsOf(store, "ann").stocks).toHaveLength(0);
});

test("each user only sees their own assets", () => {
  const store = makeStore();
  store.dispatch(addAsset(stock("ann", "AAPL")));
  store.dispatch(addAsset(stock("bob", "MSFT")));

  expect(assetsOf(store, "ann").stocks.map((a) => a.name)).toEqual(["AAPL"]);
  expect(assetsOf(store, "bob").stocks.map((a) => a.name)).toEqual(["MSFT"]);
  expect(assetsOf(store, "carol").stocks).toEqual([]);
});

test("two assets with the same name stay separate", () => {
  const store = makeStore();
  store.dispatch(addAsset(stock("ann", "AAPL", 100)));
  store.dispatch(addAsset(stock("ann", "AAPL", 200)));
  const [first, second] = assetsOf(store, "ann").stocks;
  expect(first.id).not.toEqual(second.id);

  store.dispatch(updateAsset({ ...second, value: 250 }));
  store.dispatch(deleteAsset(first));
  const remaining = assetsOf(store, "ann").stocks;
  expect(remaining).toHaveLength(1);
  expect(remaining[0]).toMatchObject({ id: second.id, value: 250 });

  store.dispatch(undoDelete());
  expect(assetsOf(store, "ann").stocks).toHaveLength(2);
});

test("deleting an account removes only that user and their assets", () => {
  const store = makeStore();
  store.dispatch(createUser({ id: "ann", password: "a" }));
  store.dispatch(createUser({ id: "bob", password: "b" }));
  store.dispatch(addAsset(stock("ann", "AAPL")));
  store.dispatch(addAsset(stock("bob", "MSFT")));
  store.dispatch(loginSuccess("ann"));

  store.dispatch(deleteUserAssets("ann"));
  store.dispatch(deleteUser("ann"));

  const { auth } = store.getState();
  expect(auth.isAuthenticated).toBe(false);
  expect(auth.save.map((u) => u.id)).toEqual(["bob"]);
  expect(assetsOf(store, "ann").stocks).toEqual([]);
  expect(assetsOf(store, "bob").stocks).toHaveLength(1);
});

test("category names are capitalized consistently", () => {
  expect(cleanName("stocks")).toBe("Stocks");
  expect(cleanName("real_estate")).toBe("Real Estate");
  expect(cleanName("crypto_currency")).toBe("Crypto Currency");
});
