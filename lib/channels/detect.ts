import { esmplusAdapter } from "./esmplus";
import { smartstoreAdapter } from "./smartstore";
import { coupangAdapter } from "./coupang";
import { ChannelAdapter } from "./types";

export const ADAPTERS: ChannelAdapter[] = [
  esmplusAdapter,
  smartstoreAdapter,
  coupangAdapter,
];

export function detectChannel(headers: string[]): ChannelAdapter | null {
  return ADAPTERS.find((a) => a.detect(headers)) ?? null;
}
