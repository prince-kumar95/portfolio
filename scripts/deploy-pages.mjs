import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, mkdtempSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

function git(...args) {
  const shouldInherit = args.includes('push') || args.includes('commit');
  return execFileSync('git', args, {
    encoding: 'utf8',
    stdio: shouldInherit ? 'inherit' : 'pipe',
  });
}

if (!existsSync('dist/index.html')) {
  throw new Error('dist/index.html was not found. Run npm run build first.');
}

let worktree;

try {
  worktree = mkdtempSync(join(tmpdir(), 'portfolio-pages-'));

  try {
    git('fetch', 'origin', 'gh-pages');
  } catch {
    // The first deployment creates the branch.
  }

  let hasGhPages = false;
  try {
    git('show-ref', '--verify', '--quiet', 'refs/remotes/origin/gh-pages');
    hasGhPages = true;
  } catch {
    hasGhPages = false;
  }

  if (hasGhPages) {
    git('worktree', 'add', '--detach', worktree, 'origin/gh-pages');
  } else {
    git('worktree', 'add', '--detach', worktree, 'HEAD');
    execFileSync('git', ['-C', worktree, 'switch', '--orphan', 'gh-pages'], { stdio: 'inherit' });
  }

  git('-C', worktree, 'rm', '-rf', '--ignore-unmatch', '.');
  for (const entry of readdirSync('dist')) {
    cpSync(join('dist', entry), join(worktree, entry), {
      recursive: true,
      dereference: true,
    });
  }
  writeFileSync(join(worktree, '.nojekyll'), '');

  git('-C', worktree, 'add', '-A');

  try {
    git('-C', worktree, 'diff', '--cached', '--quiet');
  } catch {
    git('-C', worktree, 'commit', '-m', 'Deploy portfolio to GitHub Pages');
  }

  git('-C', worktree, 'push', 'origin', 'HEAD:refs/heads/gh-pages');
  console.log('Deployed dist to the gh-pages branch.');
} finally {
  if (worktree) {
    try {
      git('worktree', 'remove', '--force', worktree);
    } catch {
      rmSync(worktree, { recursive: true, force: true });
    }
  }
}
