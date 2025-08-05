import { generateSecretKey, nip17, SimplePool } from "nostr-tools";
import { decode } from "nostr-tools/nip19";

const pool = new SimplePool();
const relays = ["wss://relay.damus.io", "wss://relay.primal.net"];
const target = decode(
  "npub1mhcr4j594hsrnen594d7700n2t03n8gdx83zhxzculk6sh9nhwlq7uc226",
);

export async function sendEncryptedDm(message: string) {
  const randomKey = generateSecretKey();
  const wrapped = nip17.wrapEvent(
    randomKey,
    { publicKey: target.data },
    message,
  );
  console.log(wrapped);
  const pubs = pool.publish(relays, wrapped);
  return Promise.allSettled(pubs);
}
