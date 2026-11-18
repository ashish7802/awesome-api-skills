import fs from 'fs';
import path from 'path';

export function assertSkillId(id: string): void {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id)) {
    throw new Error('Skill ID must contain only lowercase letters, numbers, and hyphens.');
  }
}

/**
 * Resolves a target installation/uninstallation directory strictly within `baseDir`.
 * Rejects absolute paths, parent directory traversals (`..`), and symlinks escaping `baseDir`.
 */
export function resolveSafeTargetDir(baseDir: string, targetArg: string, skillId: string): string {
  assertSkillId(skillId);

  const trimmedTarget = (targetArg || '.claude/skills').trim();
  if (!trimmedTarget) {
    throw new Error('Target directory cannot be empty.');
  }
  if (path.isAbsolute(trimmedTarget)) {
    throw new Error(
      `Unsafe target path "${trimmedTarget}": absolute paths are not allowed outside the workspace.`,
    );
  }
  if (trimmedTarget.includes('\0')) {
    throw new Error('Unsafe target path: null bytes are not allowed.');
  }

  const resolvedBase = path.resolve(baseDir);
  const resolvedTargetRoot = path.resolve(resolvedBase, trimmedTarget);
  const resolvedDest = path.resolve(resolvedTargetRoot, skillId);

  const relRoot = path.relative(resolvedBase, resolvedTargetRoot);
  const relDest = path.relative(resolvedBase, resolvedDest);

  if (
    !relDest ||
    relRoot.startsWith('..') ||
    path.isAbsolute(relRoot) ||
    relDest.startsWith('..') ||
    path.isAbsolute(relDest)
  ) {
    throw new Error(
      `Unsafe target path "${targetArg}": target directory must stay inside the current workspace (${resolvedBase}).`,
    );
  }

  // Verify existing parent or destination does not escape via symlink
  const realBase = fs.existsSync(resolvedBase) ? fs.realpathSync(resolvedBase) : resolvedBase;
  for (const candidate of [resolvedTargetRoot, resolvedDest]) {
    if (fs.existsSync(candidate)) {
      const realCandidate = fs.realpathSync(candidate);
      const realRel = path.relative(realBase, realCandidate);
      if (realRel.startsWith('..') || path.isAbsolute(realRel)) {
        throw new Error(
          `Unsafe target path "${targetArg}": symlink resolves outside the workspace.`,
        );
      }
    }
  }

  return resolvedDest;
}
