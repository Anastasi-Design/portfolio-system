import { createGitHubReader } from "@keystatic/core/reader/github";
import { cookies } from "next/headers";
import type { StaticImageData } from "next/image";
import config, { githubRepo } from "../../keystatic.config";
import { toWork } from "./works";

/** Гілка, яку показує превʼю. */
export const PREVIEW_BRANCH_COOKIE = "preview-branch";
/** Вхід в адмінку: цей cookie ставить Keystatic. */
const ADMIN_TOKEN_COOKIE = "keystatic-gh-access-token";

/** Чи може ця людина редагувати кейси: увійшла в адмінку і має право запису в репозиторій. */
export async function canPreview(): Promise<boolean> {
  const token = (await cookies()).get(ADMIN_TOKEN_COOKIE)?.value;
  if (!token) return false;
  const [owner, name] = githubRepo.split("/");
  const response = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      query: "query($owner:String!,$name:String!){repository(owner:$owner,name:$name){viewerPermission}}",
      variables: { owner, name },
    }),
    cache: "no-store",
  });
  if (!response.ok) return false;
  const result = await response.json();
  return ["ADMIN", "MAINTAIN", "WRITE"].includes(result.data?.repository?.viewerPermission);
}

/**
 * Кейс для превʼю, разом із чернетками. Читається з GitHub, а не з файлів збірки,
 * тому щойно збережене видно одразу. Викликати лише в режимі превʼю (draftMode).
 */
export async function getPreviewWork(slug: string) {
  const cookieStore = await cookies();
  const branch = cookieStore.get(PREVIEW_BRANCH_COOKIE)?.value ?? "main";
  const reader = createGitHubReader(config, {
    repo: githubRepo,
    ref: branch,
    token: cookieStore.get(ADMIN_TOKEN_COOKIE)?.value,
  });
  const entry = await reader.collections.work.read(slug);
  if (!entry) return undefined;

  // картинок нового кейсу ще немає у збірці, тому беремо їх теж із GitHub.
  // Розмір умовний: справжні пропорції браузер візьме з самої картинки
  const loadImage = async (file: string): Promise<StaticImageData> => ({
    src: `https://raw.githubusercontent.com/${githubRepo}/${branch}/src/assets/works/${slug}/${encodeURIComponent(file)}`,
    width: 1460,
    height: 872,
  });

  return {
    work: await toWork(slug, entry, loadImage),
    content: (await entry.content()).node,
    loadImage,
  };
}
