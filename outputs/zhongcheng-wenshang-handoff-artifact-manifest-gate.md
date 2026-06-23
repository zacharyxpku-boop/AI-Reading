# Zhongcheng Wenshang Handoff Artifact Manifest Gate

Generated at: 2026-06-23T22:45:42.472Z

Conclusion: HANDOFF_MANIFEST_READY

This gate proves that the named handoff artifacts exist and records SHA-256 checksums for them. It does not prove that the product is pilot-ready, deployed, legally approved, or connected to real WeChat infrastructure.

## Summary

- Artifact count: 70
- Missing count: 0
- Manifest JSON: outputs/zhongcheng-wenshang-handoff-artifact-manifest.json

## Artifacts

| Group | Path | Exists | Bytes | SHA-256 |
|---|---|---|---:|---|
| root | AGENTS.md | YES | 3833 | 71c07e4fdca5f8865580a329079e7b572c2e66c564bdbe0d863bee995a10b875 |
| root | scripts/verify.ps1 | YES | 2138 | db17cf255fa6e176489be3206d4507d44029f79d728a4c703ea04216f53a4d43 |
| root | .github/workflows/trial-readiness.yml | YES | 1597 | 22c003a3f66cdbe127467220e6163928ae9515aaf076b92c52af849fda70d00c |
| api | work/zhongcheng-wenshang-api/package.json | YES | 1201 | 77bcb08ab08fb99e0a0f38244179f5d13c8f43600ea9ba46fb37ad3b5848e03c |
| api | work/zhongcheng-wenshang-api/src/server.mjs | YES | 1488 | cd01ee9393807e115c13ffc1db631aa6d6a484caa6796f1034a55694753c336f |
| api | work/zhongcheng-wenshang-api/src/services/mvpService.mjs | YES | 14884 | d7f23f8253424ef3294fa372ff8a3fafe7b7ac0c8fec0dcdd79c975e7c98e897 |
| api | work/zhongcheng-wenshang-api/src/data/postgresRepositories.mjs | YES | 29651 | 99cda17f007e8473ae5ac848cd423f78f38604896df06f275d4854910bd3b918 |
| api | work/zhongcheng-wenshang-api/tests/api.test.mjs | YES | 23904 | 8152bbbfac726dfdd68a9858c65a0bd5c3f4b2c44557c9ff8d7c3c783b02c94f |
| api | work/zhongcheng-wenshang-api/Dockerfile | YES | 670 | f3a2eab028298a6def49e2183a3c58d27076d13802e611ae41f757ddfac33612 |
| api | work/zhongcheng-wenshang-api/.env.trial.example | YES | 1211 | 44008861aabe759a9b3f72568df147ae57569beef53de30ee61af11e23a1b993 |
| api | work/zhongcheng-wenshang-api/docs/trial-deployment-handoff.md | YES | 7935 | a1f488ab89a93734369a380e6c4b72bb7626d1451c0e38ab051cb2b0045f7680 |
| api | work/zhongcheng-wenshang-api/docs/container-deployment.md | YES | 2695 | ff863a2b964a7b9518d9268eb65555001e42a51981ea7cc16f790de9561ae4a1 |
| api | work/zhongcheng-wenshang-api/db/README.md | YES | 2448 | bce31e3cd911a65ae8a4924fa1d9a3b24a5421739cde138617c5fa047d547414 |
| api | work/zhongcheng-wenshang-api/src/data/migrationRunner.mjs | YES | 1406 | d6698abe77a453d15c30b13c935ffeb2841a993e8fdad4b7fd07bab567bee942 |
| api | work/zhongcheng-wenshang-api/scripts/verify-database-handoff.mjs | YES | 7067 | c31a803df6a45e27283976650728a4a58e54efa4bb65899717058a4a57f20da8 |
| miniapp | work/zhongcheng-wenshang-miniapp/app.json | YES | 996 | ce06a460104df9b85a8bda3beb52c5d364515809c02f337ab9ce2df42cdd7743 |
| miniapp | work/zhongcheng-wenshang-miniapp/project.config.json | YES | 549 | d19006231cf3e0b49133b16a2c2085ce85e3e66af06ec40f6d3e2f4a329caaa2 |
| miniapp | work/zhongcheng-wenshang-miniapp/config/env.js | YES | 470 | b8dbc5e5f4ba173496fb9e584004896c7e2de3f4ed52196936d8b9abe58390fa |
| miniapp | work/zhongcheng-wenshang-miniapp/services/data/mvp-data-source.js | YES | 8799 | 4a02c83e163378da99a080639965bf31ef277b1d9282f75c43872a79fc585dc6 |
| miniapp | work/zhongcheng-wenshang-miniapp/services/api/client.js | YES | 1023 | fbe16a8162ec4bcb9fcc30ff57fe1b7af0f57e5a85952e0e1ec5a28290fe99ca |
| miniapp | work/zhongcheng-wenshang-miniapp/services/api/contracts.js | YES | 3518 | 462dbc9388a82553b914d62606e486f78c1cd2029518a98f652f21c5c3025d0b |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/run-trial-gates.mjs | YES | 10963 | a1e76a84aaa454175f1a7ae2dab530180a24c6d4e198bc402de8a65ae6da652c |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/trial-readiness-audit.mjs | YES | 31410 | 4af7bad8100f4833290e4e8dd5c968b206c292f64398fa9062407519be273483 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-business-decision-evidence.mjs | YES | 7462 | 44a0fc5cc1fc706401183d7ccb059e4950a23770b14f754df236aa9f4640e996 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-technical-deployment-evidence.mjs | YES | 8698 | 7c7ae1f2dc8df6f8d8872c48d1a453bee45b95bafc0dd999a1c22b856c8e161e |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-ci-readiness.mjs | YES | 5893 | db18e9519544348fea7e263822584f9f30d6c0a61a3569a57b6ce6068e8cb976 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-source-control-readiness.mjs | YES | 6206 | 1d007a836ceeb3b49c01ece6e38b0dc5f24175b2f66703d88a1523b51b87bd92 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-remote-repository-evidence.mjs | YES | 8628 | 515a6c6980cf6def4c48884681854913f6110330f33ea3087af715f0e40e7daa |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-wechat-platform-evidence.mjs | YES | 9479 | c32dd9ebdaaeac67186de8b119aefba9571a5e800247e7a239b07be99d8be6b3 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-data-protection-evidence.mjs | YES | 9697 | 7f95ed40cb41b5463d94b8ef0690a545c0094b9dc19765864ed6f04e74c6531c |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-legal-privacy-signoff.mjs | YES | 6490 | 020f3862126dfef4b923453733d5ba239296312c3fab1dd0b65d912f4041511f |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-operations-first-event.mjs | YES | 7268 | 0b3d0bf8e95709d579274cb3f950fbf5a9643c88615cdbff573367cd764929cb |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/handoff-artifact-manifest.mjs | YES | 8733 | 3990f39212444059625940080971654d61a33fd11b5a00fb25f39d9bd9c08307 |
| miniapp | work/zhongcheng-wenshang-miniapp/docs/trial-environment-config.md | YES | 2674 | 785552311175f42bae4a31bb341f003241959007495a132f332e911c4944426b |
| miniapp | work/zhongcheng-wenshang-miniapp/docs/wechat-devtools-trial-runbook.md | YES | 9703 | c8e881ee780aacc3780563e6837d376cf0c9b3a4b05cbc690af35a830c8e783a |
| outputs | outputs/zhongcheng-wenshang-final-prd.md | YES | 10710 | d75c256f19a70b316e15a4837584652b997e15070e7b2a1bb3d8165a953fc304 |
| outputs | outputs/zhongcheng-wenshang-user-journeys.md | YES | 7481 | 40e65a715b8f0ab7f8f96bb1387bd1c1222f4f0dd2971ff574045005582439b4 |
| outputs | outputs/zhongcheng-wenshang-role-permissions.md | YES | 7436 | 7faaef3f9967d4cd0c7e8a6f441a903955921ae436144a6ca1761f42ae59241b |
| outputs | outputs/zhongcheng-wenshang-technical-architecture.md | YES | 6633 | ec782e87c4b0410e1710d70711d82bce9928ae0c3a6c75d7d344fb30e34a178c |
| outputs | outputs/zhongcheng-wenshang-database-schema.md | YES | 9842 | 3cf90048562139570ea376d9e37cc4d493edb48a6b0d231ef016e441b7002553 |
| outputs | outputs/zhongcheng-wenshang-api-spec.md | YES | 10396 | ec4c1e4d751c412b4a180a9a95cb33e81cabab8a2bf6e9dca2a8385e7779b36b |
| outputs | outputs/zhongcheng-wenshang-miniapp-migration-plan.md | YES | 6639 | ce33a683b6c366ffe855ed0376782d152524a48718d7e874a3864b9e07d3416c |
| outputs | outputs/zhongcheng-wenshang-launch-readiness-review.md | YES | 3020 | 6d25bc0f794f86c4fc5a2cf050f8c63d8662fabcce96fe4f2a56e079e46bee46 |
| outputs | outputs/zhongcheng-wenshang-pilot-ops-playbook.md | YES | 2520 | a27b2339aa99bb6bd40c815038be157201370b8d187838e8f4f16a40050fe4d2 |
| outputs | outputs/zhongcheng-wenshang-compliance-review.md | YES | 2020 | 3436c8c2da8a712a9e03c06871268af7850a1aabb052bbeb3214539d0a7a745e |
| outputs | outputs/zhongcheng-wenshang-development-backlog.md | YES | 7170 | a6f83508708ef58b95f173480259050a38c91cab5fabfd8611b482f307844766 |
| outputs | outputs/zhongcheng-wenshang-next-30-days-plan.md | YES | 1859 | ca7e5a3ae2cd19a18b200921227b2078ee0665d77ea7a6dee7544f6f700cd1c3 |
| outputs | outputs/zhongcheng-wenshang-business-decision-evidence-template.md | YES | 2082 | fa15027dd619858f664a37496b82122fc54f87e8d81232613582ef49c5b01125 |
| outputs | outputs/zhongcheng-wenshang-business-decision-gate.md | YES | 2198 | b3ba034d9949b0e09a9e25353bb2947a472c94c61eb2f3dc0bf0b3e12e0ae9c6 |
| outputs | outputs/zhongcheng-wenshang-technical-deployment-evidence-template.md | YES | 2547 | 3d21c2632ffcb31e6ce5460aa1a050f4d3e73ccf8a0abe0a93aaba4502a9eede |
| outputs | outputs/zhongcheng-wenshang-technical-deployment-evidence-gate.md | YES | 2473 | 408937ecda04fde0edb2e2bbb3b1e9494df458e356a3b63d9a51cc4a7a94b95a |
| outputs | outputs/zhongcheng-wenshang-technical-go-live-handoff-pack.md | YES | 6565 | ef760b9902ab4ea019c6280dda901170a808a594a823155c8d3118cacdcb2443 |
| outputs | outputs/zhongcheng-wenshang-technical-go-live-handoff-gate.md | YES | 1435 | 5419cf5d64c3e29e649da1eea8503b5f9fc8d8351e80eff3f475a1407a202f28 |
| outputs | outputs/zhongcheng-wenshang-database-handoff-gate.md | YES | 2489 | 13e321eeaa2586d1bf18da49c1e32bae1ca7848836e1b4ba708d7bf13f5c510b |
| outputs | outputs/zhongcheng-wenshang-legal-privacy-signoff-template.md | YES | 2193 | 1f8755e5c43eef21d032aa28874a9b8ca48d41bc1d5b6de2f8e6eb6012b2cf53 |
| outputs | outputs/zhongcheng-wenshang-legal-privacy-signoff-gate.md | YES | 2028 | 687ae4bbb81ce1bc9cc320b2a91ab227eb9d90511c88b695c23902765f8b80bd |
| outputs | outputs/zhongcheng-wenshang-operations-first-event-evidence-template.md | YES | 1895 | bb54506626175e1fcf38549e29c21ac020ed57a8ff6e0986c2b74deff4173e76 |
| outputs | outputs/zhongcheng-wenshang-operations-first-event-gate.md | YES | 2061 | 20b147e10924ffd07b155d3d87fe97c1bd064df5d38ca972df096ccffb0c0195 |
| outputs | outputs/zhongcheng-wenshang-release-review-packet-index.md | YES | 21607 | adfeefdef068b38f4d3de1ef3563883d70144828970e45633350299ff1e62c13 |
| outputs | outputs/zhongcheng-wenshang-source-control-readiness-gate.md | YES | 2037 | 0523c05932d449d1aa1df96b506226344bb5f63c8f9e4e30c90358f3a893bc15 |
| outputs | outputs/zhongcheng-wenshang-remote-repository-evidence-template.md | YES | 2546 | 007ab153d051c43fbe0266ca9a5660b3328ff059c65098934bf6268c6bea6cf5 |
| outputs | outputs/zhongcheng-wenshang-remote-repository-evidence-gate.md | YES | 2410 | cc3f60071b085cca380f0d2a54a5386446c51e712e764adaddc00b35ccdc9572 |
| outputs | outputs/zhongcheng-wenshang-wechat-platform-evidence-template.md | YES | 3378 | 9b8bee377a9f625d715d27abcbf5c924862b371bcce4f8d2c218154eb445b11c |
| outputs | outputs/zhongcheng-wenshang-wechat-platform-evidence-gate.md | YES | 2573 | c7664b85397c16bc11f3615ccb2ea00852fd6f171c8152dbe96da7031aa3158e |
| outputs | outputs/zhongcheng-wenshang-data-protection-evidence-template.md | YES | 3488 | e28d9d36237e471d761a2aa82e4947c25fc944540fd4b1249daf2d8f49f0ea26 |
| outputs | outputs/zhongcheng-wenshang-data-protection-evidence-gate.md | YES | 2679 | 63003333e7780cc2c5d036eb5b30b96aede010b2d22f619b329d8997be6f7fb9 |
| outputs | outputs/zhongcheng-wenshang-ci-readiness-gate.md | YES | 2019 | 7b461940b917ec16597d8942d48f907c3178bb248125ef9836a1d76cfcb32ae8 |
| outputs | outputs/zhongcheng-wenshang-release-provenance-report.md | YES | 3856 | 6135010f038c84294ddc6eb1ef3a83fcb061a3aa907be3360b1b340cfd99bf67 |
| outputs | outputs/zhongcheng-wenshang-evidence-intake-checklist.md | YES | 12491 | 97fb1d614d5a8efa7248b774fb6277f720e8d6af0d2fa8b7858a077e2645768d |
| outputs | outputs/zhongcheng-wenshang-evidence-intake-status-report.md | YES | 9748 | fe7cbc60b124e3d71679549222c47fb582ffbce86b386b62032fdde6a4dc42ab |

## Boundary

- This is a handoff integrity control, not a production readiness claim.
- Any changed artifact after this report must be regenerated before handoff.
- Volatile rollup reports, including the unified gate, dashboard, and final readiness gate, are intentionally excluded because they are regenerated during the same command chain.
- Source control readiness, release provenance, WeChat evidence, backend smoke, and legal/privacy sign-off remain separate gates.

