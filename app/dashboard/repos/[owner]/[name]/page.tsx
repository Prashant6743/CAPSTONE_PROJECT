import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getSessionUser, getUserGithubToken } from "@/module/auth/utils/auth-utils";
import { getGithubPullRequests } from "@/module/github/lib/github";
import RepoDetailsClient from "./components/RepoDetailsClient";

interface PageProps {
  params: Promise<{
    owner: string;
    name: string;
  }>;
}

export default async function RepoDetailsPage({ params }: PageProps) {
  const { owner, name } = await params;
  const user = await getSessionUser();

  if (!user) {
    redirect("/");
  }

  // Fetch repository settings from DB
  const repository = await prisma.repository.findFirst({
    where: { owner, name, userId: user.id },
  });

  if (!repository) {
    redirect("/dashboard");
  }

  // Fetch PRs from GitHub (or fallback mocks)
  let githubPRs: any[] = [];
  try {
    const token = await getUserGithubToken(user.id);
    githubPRs = await getGithubPullRequests(token, owner, name);
  } catch (error) {
    console.error(`Failed to fetch GitHub PRs for ${owner}/${name}:`, error);
  }

  // Fetch reviewed PRs from DB
  const reviewedPRs = await prisma.pullRequest.findMany({
    where: { repositoryId: repository.id },
    select: {
      number: true,
      title: true,
      state: true,
      author: true,
      createdAt: true,
    },
    orderBy: { number: "desc" },
  });
  const reviewedPRNumbers = new Set(reviewedPRs.map((pr) => pr.number));
  const githubPRNumbers = new Set(githubPRs.map((pr) => pr.number));

  // Merge GitHub PRs with any DB-reviewed PRs missing from the GitHub response
  const pullRequests = [
    ...githubPRs.map(pr => ({
      ...pr,
      reviewed: reviewedPRNumbers.has(pr.number),
    })),
    ...reviewedPRs
      .filter(pr => !githubPRNumbers.has(pr.number))
      .map(pr => ({
        number: pr.number,
        title: pr.title,
        state: pr.state,
        author: pr.author,
        branch: "github",
        date: pr.createdAt.toISOString().split("T")[0],
        reviewed: true,
      })),
  ];

  return <RepoDetailsClient repository={repository} pullRequests={pullRequests} />;
}
