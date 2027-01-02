/** Public work in other people's repositories, checked on GitHub on 2 Jan 2027. States change: recheck before editing. */
export type State = "merged" | "open" | "closed";

export interface Contribution {
  repo: string;
  number: number;
  type: "pull" | "issues";
  state: State;
  summary: string;
}

export const contributionUrl = (c: Contribution) => `https://github.com/${c.repo}/${c.type}/${c.number}`;

export const pullRequests: Contribution[] = [
  {
    repo: "tensorpass/aiconnect",
    number: 1217,
    type: "pull",
    state: "merged",
    summary: "An action the visitor declined no longer gets a second approval card when the model repeats it in the same run.",
  },
  {
    repo: "StaysUp/agentbus",
    number: 308,
    type: "pull",
    state: "merged",
    summary: "One failed usage check no longer makes an unchanged plan reading get recorded again.",
  },
  {
    repo: "StaysUp/agentbus",
    number: 307,
    type: "pull",
    state: "merged",
    summary: "A retried turn drops the old model name if the agent has moved to another harness or access.",
  },
  {
    repo: "StaysUp/agentbus",
    number: 28,
    type: "pull",
    state: "merged",
    summary: "The “harness not available yet” error now says which harnesses are planned.",
  },
  {
    repo: "aitmai/quant-fund-system",
    number: 48,
    type: "pull",
    state: "open",
    summary: "Counts buy commissions in cost basis, so profit and loss matches the change in net asset value.",
  },
  {
    repo: "tensorpass/aiconnect",
    number: 505,
    type: "pull",
    state: "closed",
    summary: "Keeps null allowed on a nullable Gemini field that accepts more than one type.",
  },
  {
    repo: "tensorpass/aiconnect",
    number: 1218,
    type: "pull",
    state: "closed",
    summary: "Releases the subscription left behind when a wait for wallet approval is cancelled.",
  },
];

/** Issues reported and not already covered by one of the pull requests above. */
export const issues: Contribution[] = [
  {
    repo: "tensorpass/aiconnect",
    number: 425,
    type: "issues",
    state: "closed",
    summary: "Reported that very long approval timeouts expired after 1 ms. Fixed in another contributor’s pull request.",
  },
  {
    repo: "StaysUp/agentbus",
    number: 306,
    type: "issues",
    state: "open",
    summary: "Reported that a command’s result names a message id its caller never received.",
  },
];
