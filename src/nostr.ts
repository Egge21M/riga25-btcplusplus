import { generateSecretKey, nip17, SimplePool } from "nostr-tools";
import { decode } from "nostr-tools/nip19";

//TODO: Set target npub
const TARGET_NPUB = "" as `npub1${string}`;

const pool = new SimplePool();
const relays = ["wss://relay.damus.io"];
const target = decode(TARGET_NPUB);

export async function sendEncryptedDm(message: string) {
  const randomKey = generateSecretKey();
  const wrapped = nip17.wrapEvent(
    randomKey,
    { publicKey: target.data },
    message,
  );
  const pubs = pool.publish(relays, wrapped);
  return Promise.allSettled(pubs);
}
