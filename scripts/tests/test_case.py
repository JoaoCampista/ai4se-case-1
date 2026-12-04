"""F-SETUP-V1: o esqueleto do case. Roda contra a árvore real (precisa das dependências: make install)."""
import json
import os
from pathlib import Path
import shutil
import subprocess
import tempfile
import unittest

ROOT = Path(__file__).resolve().parents[2]
INSTALLED = (ROOT / 'node_modules').is_dir()


def run(args, cwd=ROOT, **kw):
    return subprocess.run(args, cwd=cwd, text=True, capture_output=True, **kw)


class Case(unittest.TestCase):
    def lint_probe(self, relative, content):
        """Write a probe file, lint only it, and remove it: the rule must name the DS it enforces."""
        path = ROOT / relative
        self.assertFalse(path.exists(), relative)
        path.write_text(content)
        try:
            return run(['npx', '--no-install', 'eslint', relative])
        finally:
            path.unlink()

    @unittest.skipUnless(INSTALLED, 'dependências ausentes: rode make install')
    def test_boundaries_and_network_free_tests_are_enforced(self):
        """AC-4: each boundary of DS-00 and the network rule of DS-06 fail the lint; the real tree passes."""
        probes = [
            ('apps/web/src/__probe.ts', "import { createApp } from '../../api/src/app';\nexport const x = createApp;\n", 'DS-00 R1'),
            ('apps/web/src/__probe.ts', "import express from 'express';\nexport const x = express;\n", 'DS-00 R1'),
            ('apps/api/src/__probe.ts', "import { App } from '../../web/src/App';\nexport const x = App;\n", 'DS-00 R2'),
            ('apps/api/src/__probe.ts', "import React from 'react';\nexport const x = React;\n", 'DS-00 R2'),
            ('packages/contract/src/__probe.ts', "import express from 'express';\nexport const x = express;\n", 'DS-00 R3'),
            ('apps/web/src/__probe.test.ts', "export const x = () => fetch('/api/health');\n", 'DS-06 R2'),
        ]
        for relative, content, rule in probes:
            result = self.lint_probe(relative, content)
            self.assertNotEqual(result.returncode, 0, relative)
            self.assertIn(rule, result.stdout, relative)
        allowed = self.lint_probe('apps/web/src/__probe.ts', "import { ROUTES } from '@case/contract';\nexport const x = ROUTES;\n")
        self.assertEqual(allowed.returncode, 0, allowed.stdout)
        self.assertEqual(run(['npx', '--no-install', 'eslint', '.']).returncode, 0)

    def test_workspace_check_accuses_name_script_and_misplaced_test(self):
        """AC-4: DS-06 R1 and DS-07 R1/R3 in a copy; the real tree passes."""
        self.assertEqual(run(['node', 'scripts/check-workspaces.mjs']).returncode, 0)
        with tempfile.TemporaryDirectory(prefix='case-ws-') as temp:
            copy = Path(temp)
            for folder in ('apps', 'packages'):
                shutil.copytree(ROOT / folder, copy / folder, ignore=shutil.ignore_patterns('node_modules', 'dist'))
            (copy / 'scripts').mkdir()
            shutil.copy(ROOT / 'scripts/check-workspaces.mjs', copy / 'scripts/check-workspaces.mjs')
            manifest = copy / 'apps/api/package.json'
            data = json.loads(manifest.read_text())
            data['name'] = 'servidor'
            del data['scripts']['test']
            manifest.write_text(json.dumps(data))
            (copy / 'apps/api/src/extra.test.ts').write_text('export {};\n')
            result = run(['node', 'scripts/check-workspaces.mjs'], cwd=copy)
            self.assertNotEqual(result.returncode, 0)
            for text in ('DS-07 R1', 'falta o script test', 'DS-07 R3'):
                self.assertIn(text, result.stderr, text)
            (copy / 'packages/contract/package.json').write_text('{broken')
            self.assertIn('ilegível', run(['node', 'scripts/check-workspaces.mjs'], cwd=copy).stderr)

    def test_make_check_includes_the_product_and_fails_without_dependencies(self):
        """AC-5: the product target is part of the check and refuses to pass with nothing installed."""
        makefile = (ROOT / 'Makefile').read_text()
        self.assertIn('$(MAKE) produto', makefile.split('_check: lint')[1].split('produto:')[0])
        with tempfile.TemporaryDirectory(prefix='case-mk-') as temp:
            shutil.copy(ROOT / 'Makefile', Path(temp) / 'Makefile')
            result = run(['make', '--no-print-directory', 'produto'], cwd=temp)
            self.assertNotEqual(result.returncode, 0)
            self.assertIn('make install', result.stderr)
        workflow = (ROOT / '.github/workflows/ci.yml').read_text()
        self.assertLess(workflow.index('npm ci'), workflow.index('make check'))

    def guard(self, command, active=False):
        with tempfile.TemporaryDirectory(prefix='case-guard-') as temp:
            copy = Path(temp)
            for folder in ('.claude', 'scripts', '.specs'):
                shutil.copytree(ROOT / folder, copy / folder, ignore=shutil.ignore_patterns('__pycache__'))
            (copy / '.sdd').mkdir()
            (copy / '.sdd/active-spec').write_text('F-SETUP-V1\n' if active else '')
            subprocess.run(['git', 'init', '-q'], cwd=copy, check=True)
            env = {k: v for k, v in os.environ.items() if not k.startswith(('GIT_', 'SDD_', 'CLAUDE_'))}
            env['CLAUDE_PROJECT_DIR'] = str(copy)
            payload = json.dumps(dict(tool_name='Bash', cwd=str(copy), tool_input=dict(command=command)))
            result = subprocess.run(['bash', str(copy / '.claude/hooks/bash-guard.sh')], input=payload, text=True, capture_output=True, env=env)
            self.assertEqual(result.returncode, 0, result.stderr)
            return json.loads(result.stdout).get('hookSpecificOutput', {}).get('permissionDecision')

    def test_harness_is_configured_for_the_stack(self):
        """AC-6: role paths, post-edit commands, fences and npm permissions; the guard still asks for a spec."""
        import sys
        sys.path.insert(0, str(ROOT / 'scripts/sdd'))
        os.environ.setdefault('CLAUDE_PROJECT_DIR', str(ROOT))
        import harness
        config = harness.config()  # raises on an invalid file
        self.assertIn('apps/web/src', config['roles']['design']['paths'])
        self.assertIn('apps/api/src', config['roles']['arquiteto']['paths'])
        for path in config['roles']['design']['paths'] + config['roles']['arquiteto']['paths']:
            self.assertTrue((ROOT / path).exists(), path)
        names = {entry['name'] for entry in config['post_edit']}
        self.assertEqual(names, {'formato', 'lint'})
        self.assertTrue({'tipos', 'lint-e-fronteiras', 'testes-do-produto'} <= {fence['name'] for fence in config['fences']})
        self.assertIn('produto', config['long_runs'])
        allow = json.loads((ROOT / '.claude/settings.json').read_text())['permissions']['allow']
        for rule in ('Bash(npm ci)', 'Bash(npm test*)', 'Bash(npx vitest *)'):
            self.assertIn(rule, allow)
        for wide in ('Bash(npm *)', 'Bash(npx *)', 'Bash(node *)', 'Bash(npm install*)'):
            self.assertNotIn(wide, allow)
        # A new dependency or a generator is a code write: denied without a spec, allowed with the setup spec active.
        self.assertEqual(self.guard('npm install -w @case/api zod'), 'deny')
        self.assertEqual(self.guard('npm create vite@latest apps/outro'), 'deny')
        self.assertIsNone(self.guard('npm test'))
        self.assertIsNone(self.guard('npm ci'))
        self.assertIsNone(self.guard('npm install -w @case/api zod', active=True))
        self.assertEqual(self.guard('make produto | tail -5', active=True), 'deny')  # a long run in a pipe without tee

    @unittest.skipUnless(INSTALLED, 'dependências ausentes: rode make install')
    def test_post_edit_formats_and_reports_lint_on_a_real_file(self):
        """AC-6: the configured adapter runs prettier and eslint on an edited product file and never blocks."""
        probe = ROOT / 'apps/api/src/__probe.ts'
        self.assertFalse(probe.exists())
        probe.write_text("import React from 'react'\nexport const   x = React\n")
        try:
            payload = json.dumps(dict(hook_event_name='PostToolUse', tool_name='Write', cwd=str(ROOT), tool_input=dict(file_path=str(probe))))
            env = dict(os.environ, CLAUDE_PROJECT_DIR=str(ROOT))
            result = subprocess.run(['bash', str(ROOT / '.claude/hooks/post-code-edit.sh')], input=payload, text=True, capture_output=True, env=env)
            self.assertEqual(result.returncode, 0)
            context = json.loads(result.stdout)['hookSpecificOutput']['additionalContext']
            self.assertIn('DS-00 R2', context)  # the boundary reaches the agent right after the edit
            self.assertEqual(probe.read_text(), "import React from 'react';\nexport const x = React;\n")  # prettier rewrote it
        finally:
            probe.unlink()


if __name__ == '__main__':
    unittest.main()
