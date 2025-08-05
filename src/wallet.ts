import { CashuMint, CashuWallet } from "@cashu/cashu-ts";

export const MINT_URL = "https://testnut.cashu.space";
export const wallet = new CashuWallet(new CashuMint(MINT_URL));
