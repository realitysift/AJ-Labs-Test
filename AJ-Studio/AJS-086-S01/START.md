# AJ Studio 0.8.6 • AJS-086-S01 • 18 December 2026
Private engineering checkpoint. Only AJS0.8.6.html is current. The older HTML files are test inputs. All runtime assets are embedded. The historical notice and handover notes retain their original dates and version references. This file supersedes their task assignments.
 
1. Check for superseding Concord instructions. Compare the ZIP SHA-256 with Concord before extracting into a clean folder. Run python sync_check.py there. Confirm version, ID, computed HTML SHA-256 and retrieval route via Concord before debugging, implementation or validation. If anything differs, request a fresh package and continue independent work.
2. Claude owns independent cancellation and memory QA only. Reconcile any pending second submission against this parent. In a separate copy add claude_qa/ tests for repeated cancel, recovery, dense render resource use and subsequent successful export. Record environment, actual observations and uncertainties. No edits to application or existing tests. No paid services. Return actual scripts or applicable patch, raw results, exact parent ID/version/SHA, changed paths and limitations via private branch or files to Jay. Send location and hashes through Concord. Keep history.
3. Astra owns application, release work and integration. Check parent and newest checkpoint before applying a return on a separate branch. Resolve overlaps, rerun suite and save a new immutable checkpoint. Never overwrite newer files. All earlier AJ Studio goals remain active.

## Changes since Claude's last known 0.8.3 base
0.8.4–5 moved to manual authoring, mobile multi-bar editing, piano, track mix, editable projects, recovery and WAV export. See History085.md. 0.8.6 ports transport fixes, aligns first-hit rendering, bounds scheduling and adds progress, cancellation and tail handling. See HANDOVER.md. S01 adds verification and fresh QA evidence without changing application bytes.

## Open issues
Cancellation memory recovery and dense workloads are unverified. Encoding blocks synchronously. Long tails may be cut. Duration limits remain provisional. Android backgrounding, real-device long exports, listening checks and historical onset differences remain open. No release signoff.

## Reproduce
Python 3.11+ with pip install -r requirements.txt and CHROME pointing to Chromium (tested with @sparticuz/chromium 143.0.4, optional npm lock included). Run python sync_check.py --qa in a trusted, isolated test environment. Reports are written to a new folder. The 48 integrity fixtures check the analyser and record the legacy comparison file hash. verification.json identifies the current app. Keep the original archive intact.
