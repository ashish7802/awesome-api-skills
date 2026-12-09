import { Octokit } from "octokit";

const octokit = new Octokit({ auth: process.env.GITHUB_TOKEN });

export async function listOpenPullRequests(owner: string, repo: string) {
  if (!process.env.GITHUB_TOKEN) {
    throw new Error("Missing GITHUB_TOKEN");
  }
  const { data } = await octokit.rest.pulls.list({
    owner,
    repo,
    state: "open",
    per_page: 20,
  });
  return data.map((pr) => ({ number: pr.number, title: pr.title, url: pr.html_url }));
}
