import { ethers } from "ethers";
import FakeBAYC from "./contracts/FakeBAYC.json";
import FakeNefturians from "./contracts/FakeNefturians.json";

import FakeMeebits from "./contracts/FakeMeebits.json";
import FakeMeebitsClaimer from "./contracts/FakeMeebitsClaimer.json";

export const FAKE_MEEBITS_ADDRESS =
  "0xD1d148Be044AEB4948B48A03BeA2874871a26003";

export const FAKE_MEEBITS_CLAIMER_ADDRESS =
  "0x5341e225Ab4D29B838a813E380c28b0eFD6FBa55";

export function getFakeMeebitsContract(providerOrSigner) {
  return new ethers.Contract(
    FAKE_MEEBITS_ADDRESS,
    FakeMeebits.abi,
    providerOrSigner
  );
}

export function getFakeMeebitsClaimerContract(providerOrSigner) {
  return new ethers.Contract(
    FAKE_MEEBITS_CLAIMER_ADDRESS,
    FakeMeebitsClaimer.abi,
    providerOrSigner
  );
}


export const FAKE_NEFTURIANS_ADDRESS =
  "0x9bAADf70BD9369F54901CF3Ee1b3c63b60F4F0ED";

export function getFakeNefturiansContract(providerOrSigner) {
  return new ethers.Contract(
    FAKE_NEFTURIANS_ADDRESS,
    FakeNefturians.abi,
    providerOrSigner
  );
}


export const FAKE_BAYC_ADDRESS =
  "0x1dA89342716B14602664626CD3482b47D5C2005E";

export function getProvider() {
  if (!window.ethereum) {
    throw new Error("Metamask non détecté");
  }
  return new ethers.providers.Web3Provider(window.ethereum);
}

export function getFakeBaycContract(providerOrSigner) {
  return new ethers.Contract(
    FAKE_BAYC_ADDRESS,
    FakeBAYC.abi,
    providerOrSigner
  );
}
export async function getSigner() {
  const provider = getProvider();
  await provider.send("eth_requestAccounts", []);
  return provider.getSigner();
}
