<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

## Visual implementation workflow

For every visual task, perform these steps independently whenever the tools permit.

1. Inspect the live reference at https://en.manayerbamate.com/ in a browser. Use a fresh profile, rendered DOM, computed styles, public Network assets and safe interactions. Respect access controls, privacy and asset licenses. Do not submit forms or orders.
2. Review local screenshots and recordings in references/. Prefer the user's recording when it differs from the current site. Keep the originals. Collect missing clean reference views yourself, including desktop 1440x900 and mobile 390x844 first.
3. Identify the implementation technique from evidence. Keep real text, accessible controls, 3D objects and animated layers independently implemented. Never substitute screenshots or screen recordings for working UI. Do not copy proprietary source.
4. Implement only the approved feature using App Router, JSX, CSS Modules and pnpm. Justify new dependencies first.
5. Run the local application.
6. Capture clean local views separately from reference files.
7. Compare matching viewports, states, scroll offsets and animation phases.
8. Correct significant differences and repeat the comparison.
9. Verify interactions, keyboard behavior and responsive layouts.
10. Run pnpm lint and pnpm build. Resolve introduced errors.
11. Explain the result in simple Persian with English technical terms. State what was actually tested, outstanding differences and unavailable assets. Never claim visual verification without seeing the result.

Do routine browser inspection, asset discovery, screenshots and organization yourself. Keep captures and reports under references/ and out of Git. Record blockers and continue independent work.
