import { randomValueFromArray } from "@helpers/arrays";

export function randomState() {
  const states = ["Alabama", "Alaska", "Arizona", "Arkansas", "California"];
  return randomValueFromArray(states);
}
