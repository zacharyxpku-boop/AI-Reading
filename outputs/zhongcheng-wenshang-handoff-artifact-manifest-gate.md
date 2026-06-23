# Zhongcheng Wenshang Handoff Artifact Manifest Gate

Generated at: 2026-06-23T22:18:50.520Z

Conclusion: HANDOFF_MANIFEST_READY

This gate proves that the named handoff artifacts exist and records SHA-256 checksums for them. It does not prove that the product is pilot-ready, deployed, legally approved, or connected to real WeChat infrastructure.

## Summary

- Artifact count: 63
- Missing count: 0
- Manifest JSON: outputs/zhongcheng-wenshang-handoff-artifact-manifest.json

## Artifacts

| Group | Path | Exists | Bytes | SHA-256 |
|---|---|---|---:|---|
| root | AGENTS.md | YES | 3833 | 71c07e4fdca5f8865580a329079e7b572c2e66c564bdbe0d863bee995a10b875 |
| root | scripts/verify.ps1 | YES | 1931 | b66b4a9d829767191a72471a7fd745a3aa2ccbfde2e3d270a5dfe27fc9daf400 |
| root | .github/workflows/trial-readiness.yml | YES | 1597 | 22c003a3f66cdbe127467220e6163928ae9515aaf076b92c52af849fda70d00c |
| api | work/zhongcheng-wenshang-api/package.json | YES | 1033 | 0d3b0e151c3a3491a24b1cd7e2b470f1999f806afd0d401c05d96311903c3b74 |
| api | work/zhongcheng-wenshang-api/src/server.mjs | YES | 1488 | cd01ee9393807e115c13ffc1db631aa6d6a484caa6796f1034a55694753c336f |
| api | work/zhongcheng-wenshang-api/src/services/mvpService.mjs | YES | 13181 | 9375e1d0b33b632657133ba140e338360c939bd594159929bd5c7fd92e8968da |
| api | work/zhongcheng-wenshang-api/src/data/postgresRepositories.mjs | YES | 26282 | ff10870e2cd61acf78ccac9d3cf43678d0a749a72513919803b0e6d61a59e6b8 |
| api | work/zhongcheng-wenshang-api/tests/api.test.mjs | YES | 22053 | aabe286d07bf9bb56320627f69157b409cd3229fa4aa50e04d61b4751ab87ab3 |
| api | work/zhongcheng-wenshang-api/Dockerfile | YES | 670 | f3a2eab028298a6def49e2183a3c58d27076d13802e611ae41f757ddfac33612 |
| api | work/zhongcheng-wenshang-api/.env.trial.example | YES | 1211 | 44008861aabe759a9b3f72568df147ae57569beef53de30ee61af11e23a1b993 |
| api | work/zhongcheng-wenshang-api/docs/trial-deployment-handoff.md | YES | 7824 | 9148d8658395de803d0e56b29f7d4340fac416d5f1c2b121791a4571c5a292ef |
| api | work/zhongcheng-wenshang-api/docs/container-deployment.md | YES | 2695 | ff863a2b964a7b9518d9268eb65555001e42a51981ea7cc16f790de9561ae4a1 |
| miniapp | work/zhongcheng-wenshang-miniapp/app.json | YES | 996 | ce06a460104df9b85a8bda3beb52c5d364515809c02f337ab9ce2df42cdd7743 |
| miniapp | work/zhongcheng-wenshang-miniapp/project.config.json | YES | 549 | d19006231cf3e0b49133b16a2c2085ce85e3e66af06ec40f6d3e2f4a329caaa2 |
| miniapp | work/zhongcheng-wenshang-miniapp/config/env.js | YES | 470 | b8dbc5e5f4ba173496fb9e584004896c7e2de3f4ed52196936d8b9abe58390fa |
| miniapp | work/zhongcheng-wenshang-miniapp/services/data/mvp-data-source.js | YES | 8418 | c5daf21c75ed1d260a1a99f617e6e53e1eac36ef25b0f35dc2128088febf335c |
| miniapp | work/zhongcheng-wenshang-miniapp/services/api/client.js | YES | 1023 | fbe16a8162ec4bcb9fcc30ff57fe1b7af0f57e5a85952e0e1ec5a28290fe99ca |
| miniapp | work/zhongcheng-wenshang-miniapp/services/api/contracts.js | YES | 3369 | e0a04acef6ce33c04fd7fdcf4843a33b6fe54e042af978be2c7366679a689e0b |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/run-trial-gates.mjs | YES | 10252 | abf6ec72ff89664fce146de1abf39e57c4e915426d4d94709d2e9e66581db5ce |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/trial-readiness-audit.mjs | YES | 28674 | 7e999306b4b0ca58b3b25b7fb4eb651bda374cf93a36a827780eb6dd19235b39 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-business-decision-evidence.mjs | YES | 7462 | 44a0fc5cc1fc706401183d7ccb059e4950a23770b14f754df236aa9f4640e996 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-technical-deployment-evidence.mjs | YES | 8698 | 7c7ae1f2dc8df6f8d8872c48d1a453bee45b95bafc0dd999a1c22b856c8e161e |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-ci-readiness.mjs | YES | 5893 | db18e9519544348fea7e263822584f9f30d6c0a61a3569a57b6ce6068e8cb976 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-source-control-readiness.mjs | YES | 6206 | 1d007a836ceeb3b49c01ece6e38b0dc5f24175b2f66703d88a1523b51b87bd92 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-remote-repository-evidence.mjs | YES | 8628 | 515a6c6980cf6def4c48884681854913f6110330f33ea3087af715f0e40e7daa |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-wechat-platform-evidence.mjs | YES | 9479 | c32dd9ebdaaeac67186de8b119aefba9571a5e800247e7a239b07be99d8be6b3 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-legal-privacy-signoff.mjs | YES | 6490 | 020f3862126dfef4b923453733d5ba239296312c3fab1dd0b65d912f4041511f |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-operations-first-event.mjs | YES | 7268 | 0b3d0bf8e95709d579274cb3f950fbf5a9643c88615cdbff573367cd764929cb |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/handoff-artifact-manifest.mjs | YES | 8198 | fcf12b152fef83af1bb868dff57071b5bf033b33e90e9e5b3145b4e2ee9bcb70 |
| miniapp | work/zhongcheng-wenshang-miniapp/docs/trial-environment-config.md | YES | 2674 | 785552311175f42bae4a31bb341f003241959007495a132f332e911c4944426b |
| miniapp | work/zhongcheng-wenshang-miniapp/docs/wechat-devtools-trial-runbook.md | YES | 9703 | c8e881ee780aacc3780563e6837d376cf0c9b3a4b05cbc690af35a830c8e783a |
| outputs | outputs/zhongcheng-wenshang-final-prd.md | YES | 10710 | d75c256f19a70b316e15a4837584652b997e15070e7b2a1bb3d8165a953fc304 |
| outputs | outputs/zhongcheng-wenshang-user-journeys.md | YES | 7481 | 40e65a715b8f0ab7f8f96bb1387bd1c1222f4f0dd2971ff574045005582439b4 |
| outputs | outputs/zhongcheng-wenshang-role-permissions.md | YES | 7436 | 7faaef3f9967d4cd0c7e8a6f441a903955921ae436144a6ca1761f42ae59241b |
| outputs | outputs/zhongcheng-wenshang-technical-architecture.md | YES | 6633 | ec782e87c4b0410e1710d70711d82bce9928ae0c3a6c75d7d344fb30e34a178c |
| outputs | outputs/zhongcheng-wenshang-database-schema.md | YES | 9842 | 3cf90048562139570ea376d9e37cc4d493edb48a6b0d231ef016e441b7002553 |
| outputs | outputs/zhongcheng-wenshang-api-spec.md | YES | 9547 | 8268745403c551a70783868978bfb7f171625d5a88b8e81bbb38fb9a3fc09e5c |
| outputs | outputs/zhongcheng-wenshang-miniapp-migration-plan.md | YES | 6639 | ce33a683b6c366ffe855ed0376782d152524a48718d7e874a3864b9e07d3416c |
| outputs | outputs/zhongcheng-wenshang-launch-readiness-review.md | YES | 3020 | 6d25bc0f794f86c4fc5a2cf050f8c63d8662fabcce96fe4f2a56e079e46bee46 |
| outputs | outputs/zhongcheng-wenshang-pilot-ops-playbook.md | YES | 2520 | a27b2339aa99bb6bd40c815038be157201370b8d187838e8f4f16a40050fe4d2 |
| outputs | outputs/zhongcheng-wenshang-compliance-review.md | YES | 2020 | 3436c8c2da8a712a9e03c06871268af7850a1aabb052bbeb3214539d0a7a745e |
| outputs | outputs/zhongcheng-wenshang-development-backlog.md | YES | 7170 | a6f83508708ef58b95f173480259050a38c91cab5fabfd8611b482f307844766 |
| outputs | outputs/zhongcheng-wenshang-next-30-days-plan.md | YES | 1859 | ca7e5a3ae2cd19a18b200921227b2078ee0665d77ea7a6dee7544f6f700cd1c3 |
| outputs | outputs/zhongcheng-wenshang-business-decision-evidence-template.md | YES | 2082 | fa15027dd619858f664a37496b82122fc54f87e8d81232613582ef49c5b01125 |
| outputs | outputs/zhongcheng-wenshang-business-decision-gate.md | YES | 2198 | 56a30e8204b5a0857cfecac6b310eb8c6fda4f4677cfe7fd1bf46430ecd7df61 |
| outputs | outputs/zhongcheng-wenshang-technical-deployment-evidence-template.md | YES | 2547 | 3d21c2632ffcb31e6ce5460aa1a050f4d3e73ccf8a0abe0a93aaba4502a9eede |
| outputs | outputs/zhongcheng-wenshang-technical-deployment-evidence-gate.md | YES | 2473 | cef70e5ea7ea89df920a22285ea6876d21d8eb6c9c0f43268c8be5bb0075d89f |
| outputs | outputs/zhongcheng-wenshang-technical-go-live-handoff-pack.md | YES | 6392 | d3208db8f777104535968d34f7ec7436bcacf6eccfae618fefeb441abf22b44a |
| outputs | outputs/zhongcheng-wenshang-technical-go-live-handoff-gate.md | YES | 1435 | 526330b16f9ea22d0717f998bf772af5bfeb95bb74dd1db511f1e43e089291c8 |
| outputs | outputs/zhongcheng-wenshang-legal-privacy-signoff-template.md | YES | 2193 | 1f8755e5c43eef21d032aa28874a9b8ca48d41bc1d5b6de2f8e6eb6012b2cf53 |
| outputs | outputs/zhongcheng-wenshang-legal-privacy-signoff-gate.md | YES | 2028 | f8b4f4f5ff96e90a1123034f48465c3de3c974180fbe3daa71a81e3f8516e8e0 |
| outputs | outputs/zhongcheng-wenshang-operations-first-event-evidence-template.md | YES | 1895 | bb54506626175e1fcf38549e29c21ac020ed57a8ff6e0986c2b74deff4173e76 |
| outputs | outputs/zhongcheng-wenshang-operations-first-event-gate.md | YES | 2061 | 1d67674f632baa482a6d9a96d0656b4dbd91622eb74ae9d322685941dffb8e7a |
| outputs | outputs/zhongcheng-wenshang-release-review-packet-index.md | YES | 20633 | 46f993ac28b85c021d096fa08a4c2bd9011fee0e3dab43e66d0bb4f5aa13fbae |
| outputs | outputs/zhongcheng-wenshang-source-control-readiness-gate.md | YES | 2037 | 10642d613b73469b4e0a803b1ee68480f4d884551b8e085832b56c416bb6ebc3 |
| outputs | outputs/zhongcheng-wenshang-remote-repository-evidence-template.md | YES | 2546 | 007ab153d051c43fbe0266ca9a5660b3328ff059c65098934bf6268c6bea6cf5 |
| outputs | outputs/zhongcheng-wenshang-remote-repository-evidence-gate.md | YES | 2410 | e1dbe91ebacf50f69e352699446adc9540bb6dc139f0866d86f0ddfb8ce4addf |
| outputs | outputs/zhongcheng-wenshang-wechat-platform-evidence-template.md | YES | 3378 | 9b8bee377a9f625d715d27abcbf5c924862b371bcce4f8d2c218154eb445b11c |
| outputs | outputs/zhongcheng-wenshang-wechat-platform-evidence-gate.md | YES | 2573 | d0582413442e4cff3d5fa3a534f27fcdba7127e70eaf3ddf179c8f4784d3be3e |
| outputs | outputs/zhongcheng-wenshang-ci-readiness-gate.md | YES | 2019 | 465905b3aabc5cfbeb0f4d973ea1baa3aa60857affb1a5b85770a72f7e2751c0 |
| outputs | outputs/zhongcheng-wenshang-release-provenance-report.md | YES | 3856 | df5fc76820496be452b702fb1bb866d5afc69ea4afafdde548c1a7cc76172c1f |
| outputs | outputs/zhongcheng-wenshang-evidence-intake-checklist.md | YES | 10150 | 95859c2c9ec75f35627f7aae22761f75e03d84f95b91ccf7699f56a874149ea9 |
| outputs | outputs/zhongcheng-wenshang-evidence-intake-status-report.md | YES | 7812 | ea7dc5e244acc74f4b789178d6fdf0973cfd82a2e0f0957cc7a5a7fa291e44fb |

## Boundary

- This is a handoff integrity control, not a production readiness claim.
- Any changed artifact after this report must be regenerated before handoff.
- Volatile rollup reports, including the unified gate, dashboard, and final readiness gate, are intentionally excluded because they are regenerated during the same command chain.
- Source control readiness, release provenance, WeChat evidence, backend smoke, and legal/privacy sign-off remain separate gates.

