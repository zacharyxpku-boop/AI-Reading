# Zhongcheng Wenshang Handoff Artifact Manifest Gate

Generated at: 2026-06-23T23:19:16.081Z

Conclusion: HANDOFF_MANIFEST_READY

This gate proves that the named handoff artifacts exist and records SHA-256 checksums for them. It does not prove that the product is pilot-ready, deployed, legally approved, or connected to real WeChat infrastructure.

## Summary

- Artifact count: 91
- Missing count: 0
- Manifest JSON: outputs/zhongcheng-wenshang-handoff-artifact-manifest.json

## Artifacts

| Group | Path | Exists | Bytes | SHA-256 |
|---|---|---|---:|---|
| root | AGENTS.md | YES | 3833 | 71c07e4fdca5f8865580a329079e7b572c2e66c564bdbe0d863bee995a10b875 |
| root | scripts/verify.ps1 | YES | 3045 | e7f5c6eaf1bd1beed8b75114e5309fed8209a2c0e00824345d68f74e1bf4ed01 |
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
| api | work/zhongcheng-wenshang-api/docs/data-protection-trial-runbook.md | YES | 7188 | e73534eb29b0da758646a53329367aeca3ef032a00610fe429cc57cdefe9e497 |
| api | work/zhongcheng-wenshang-api/db/README.md | YES | 2448 | bce31e3cd911a65ae8a4924fa1d9a3b24a5421739cde138617c5fa047d547414 |
| api | work/zhongcheng-wenshang-api/src/data/migrationRunner.mjs | YES | 1406 | d6698abe77a453d15c30b13c935ffeb2841a993e8fdad4b7fd07bab567bee942 |
| api | work/zhongcheng-wenshang-api/scripts/verify-database-handoff.mjs | YES | 7067 | c31a803df6a45e27283976650728a4a58e54efa4bb65899717058a4a57f20da8 |
| miniapp | work/zhongcheng-wenshang-miniapp/app.json | YES | 996 | ce06a460104df9b85a8bda3beb52c5d364515809c02f337ab9ce2df42cdd7743 |
| miniapp | work/zhongcheng-wenshang-miniapp/project.config.json | YES | 549 | d19006231cf3e0b49133b16a2c2085ce85e3e66af06ec40f6d3e2f4a329caaa2 |
| miniapp | work/zhongcheng-wenshang-miniapp/config/env.js | YES | 470 | b8dbc5e5f4ba173496fb9e584004896c7e2de3f4ed52196936d8b9abe58390fa |
| miniapp | work/zhongcheng-wenshang-miniapp/services/data/mvp-data-source.js | YES | 8799 | 4a02c83e163378da99a080639965bf31ef277b1d9282f75c43872a79fc585dc6 |
| miniapp | work/zhongcheng-wenshang-miniapp/services/api/client.js | YES | 1023 | fbe16a8162ec4bcb9fcc30ff57fe1b7af0f57e5a85952e0e1ec5a28290fe99ca |
| miniapp | work/zhongcheng-wenshang-miniapp/services/api/contracts.js | YES | 3518 | 462dbc9388a82553b914d62606e486f78c1cd2029518a98f652f21c5c3025d0b |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/api-flow-check.mjs | YES | 11727 | aa960cc3650b090a09b0917094078dd7552bfdc29fc66cd86e65e61fe4235661 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-operations-rehearsal.mjs | YES | 5075 | 71b58d837432a773dfed9aacfa30096a403ddf3dd8bd3b65629cfa1a7f6ad7a5 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-compliance-copy-guard.mjs | YES | 5732 | 85fcaeae4a7136bee9629227d55d9300fa2b94aade12e13f152defb7fb815f56 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-external-blocker-dependency-map.mjs | YES | 12882 | 8cc205e1571d04ad139e8be05ca448418da729a6fc7e639d565dda33b3800f49 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-first-event-sop-pack.mjs | YES | 3468 | 6962d6af170aa44a5e4ba8ec61ca1cb5ebd3f5e15a90324e7aa0978131612f3f |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-repository-secret-redaction-guard.mjs | YES | 8929 | 70ed26ea5cb56de612664811e1ffe59d14c4069ed274f2b121f650c2a4623e96 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-pilot-metrics-evidence.mjs | YES | 9316 | cfa4b4506bce09bd7feae885c7ffe8e51b0cebf76a1fa796b31c88a0b54658fb |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-data-protection-runbook.mjs | YES | 5134 | 7dd3af92e5d7c7618a01cb184dfd9f6fefb52285b1623e7547762699a521f413 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-wechat-platform-runbook.mjs | YES | 5393 | e15bab18b32a3301daf22dd58ad719e5a6c57834d89036a3013f620d6a48a448 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/run-trial-gates.mjs | YES | 13345 | b1dc937394cc90690a316767428cc51cc45c4cfc716b4cd9cc43350bad762956 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/trial-readiness-audit.mjs | YES | 34573 | 369068f1f3d7d90d8cc98fbdbc1b260eefac44572512016d4a86510fc06a15c0 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-business-decision-evidence.mjs | YES | 7462 | 44a0fc5cc1fc706401183d7ccb059e4950a23770b14f754df236aa9f4640e996 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-technical-deployment-evidence.mjs | YES | 8698 | 7c7ae1f2dc8df6f8d8872c48d1a453bee45b95bafc0dd999a1c22b856c8e161e |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-ci-readiness.mjs | YES | 5893 | db18e9519544348fea7e263822584f9f30d6c0a61a3569a57b6ce6068e8cb976 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-source-control-readiness.mjs | YES | 6206 | 1d007a836ceeb3b49c01ece6e38b0dc5f24175b2f66703d88a1523b51b87bd92 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-remote-repository-evidence.mjs | YES | 8628 | 515a6c6980cf6def4c48884681854913f6110330f33ea3087af715f0e40e7daa |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-wechat-platform-evidence.mjs | YES | 9479 | c32dd9ebdaaeac67186de8b119aefba9571a5e800247e7a239b07be99d8be6b3 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-data-protection-evidence.mjs | YES | 9697 | 7f95ed40cb41b5463d94b8ef0690a545c0094b9dc19765864ed6f04e74c6531c |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-legal-privacy-signoff.mjs | YES | 6490 | 020f3862126dfef4b923453733d5ba239296312c3fab1dd0b65d912f4041511f |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-operations-first-event.mjs | YES | 7268 | 0b3d0bf8e95709d579274cb3f950fbf5a9643c88615cdbff573367cd764929cb |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/handoff-artifact-manifest.mjs | YES | 11319 | 765e575987ed5bce9239995ffc82b5e600469495c92c07b3a1e6c45ba61f9795 |
| miniapp | work/zhongcheng-wenshang-miniapp/docs/trial-environment-config.md | YES | 2674 | 785552311175f42bae4a31bb341f003241959007495a132f332e911c4944426b |
| miniapp | work/zhongcheng-wenshang-miniapp/docs/wechat-devtools-trial-runbook.md | YES | 9703 | c8e881ee780aacc3780563e6837d376cf0c9b3a4b05cbc690af35a830c8e783a |
| miniapp | work/zhongcheng-wenshang-miniapp/docs/wechat-platform-submission-runbook.md | YES | 7000 | cd271f1802778b4cb875673837630be29b5a29fbfc372c64556cfe1316bae428 |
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
| outputs | outputs/zhongcheng-wenshang-business-decision-gate.md | YES | 2198 | 9ed60ef132f82720ed2a3183a60192d960786906316620ac317043c37ef15da5 |
| outputs | outputs/zhongcheng-wenshang-technical-deployment-evidence-template.md | YES | 2547 | 3d21c2632ffcb31e6ce5460aa1a050f4d3e73ccf8a0abe0a93aaba4502a9eede |
| outputs | outputs/zhongcheng-wenshang-technical-deployment-evidence-gate.md | YES | 2473 | 86894a2fba3e972d8a8a333101fd4521071185b3c23e5236674c50a8c324a164 |
| outputs | outputs/zhongcheng-wenshang-technical-go-live-handoff-pack.md | YES | 6565 | ef760b9902ab4ea019c6280dda901170a808a594a823155c8d3118cacdcb2443 |
| outputs | outputs/zhongcheng-wenshang-technical-go-live-handoff-gate.md | YES | 1435 | 3aa12c35f0417c85b56c27b8c1efac755540e3c51c520861150c0f08514799f2 |
| outputs | outputs/zhongcheng-wenshang-database-handoff-gate.md | YES | 2489 | 7c8d9210cf8a24b548b774c78a778ef5e42bbfcf3f8e661213e62d74420f7480 |
| outputs | outputs/zhongcheng-wenshang-legal-privacy-signoff-template.md | YES | 2193 | 1f8755e5c43eef21d032aa28874a9b8ca48d41bc1d5b6de2f8e6eb6012b2cf53 |
| outputs | outputs/zhongcheng-wenshang-legal-privacy-signoff-gate.md | YES | 2028 | bcfa797612c53d7000630885e4d6204b18591c0843051c93a278b790ca65e4bf |
| outputs | outputs/zhongcheng-wenshang-operations-first-event-evidence-template.md | YES | 1895 | bb54506626175e1fcf38549e29c21ac020ed57a8ff6e0986c2b74deff4173e76 |
| outputs | outputs/zhongcheng-wenshang-operations-first-event-gate.md | YES | 2061 | 8a6c3685ec04d91146c8de63b27089a1925ef10f8d0ae0d0fa546202000727b8 |
| outputs | outputs/zhongcheng-wenshang-operations-rehearsal-gate.md | YES | 2007 | 9a44588cf01af85d87bf7c29138ab0a9fd789475919957d36325c7d43be0c191 |
| outputs | outputs/zhongcheng-wenshang-compliance-copy-gate.md | YES | 1897 | b693b3d7f420bf2fc556979fc129b5f851d9b0f249e65cc9897ca6f501e874b7 |
| outputs | outputs/zhongcheng-wenshang-external-blocker-dependency-map-gate.md | YES | 7962 | c947653ac405f31ccdc6371bfba5657620cee8be6f62aceb5f455e38449925db |
| outputs | outputs/zhongcheng-wenshang-first-event-sop-pack.md | YES | 7383 | f19774a8a4498824b317a11918798a1980a47d5186586fa951840a40f3860790 |
| outputs | outputs/zhongcheng-wenshang-first-event-sop-pack-gate.md | YES | 1535 | 804b47c683fad30f71ec48ddb8955c1642fd2665d9964d97c6ae3a1fa7bb03ae |
| outputs | outputs/zhongcheng-wenshang-repository-secret-redaction-gate.md | YES | 2457 | 8664055798b31bc558e3b420f46dc8abf2983441c1c4c69dff0a3754954138fb |
| outputs | outputs/zhongcheng-wenshang-pilot-metrics-evidence-template.md | YES | 4423 | 8085295ea8bef6d50df85f1093f476cb4692536fde13642d041c32da2c224f81 |
| outputs | outputs/zhongcheng-wenshang-pilot-metrics-evidence-gate.md | YES | 2630 | 3dc9f394e2098f58177ad1838f2ad9265f359d08062017119a548711c1c797e3 |
| outputs | outputs/zhongcheng-wenshang-data-protection-runbook-gate.md | YES | 1443 | 178e4c0add6ece366aa4adcfd78540757c98722b99d956aac9b47c9d666b5f7c |
| outputs | outputs/zhongcheng-wenshang-wechat-platform-runbook-gate.md | YES | 1373 | b8c09327cc95633b768d28bbd922441488055511c71dd1bf6b94b4f7e3f7e2df |
| outputs | outputs/zhongcheng-wenshang-release-review-packet-index.md | YES | 25195 | 82626291b302e3d0470e6b9bf0c5311a5da6dda6c6fa75dc4072de16011ccde5 |
| outputs | outputs/zhongcheng-wenshang-source-control-readiness-gate.md | YES | 2581 | 87a471afaf9df4c935f2c7d8f6d79617bd4f68e22351760af7066860ca616f52 |
| outputs | outputs/zhongcheng-wenshang-remote-repository-evidence-template.md | YES | 2546 | 007ab153d051c43fbe0266ca9a5660b3328ff059c65098934bf6268c6bea6cf5 |
| outputs | outputs/zhongcheng-wenshang-remote-repository-evidence-gate.md | YES | 2410 | bf698f152047a3e8d63a951ab809ebd096f5ee7503d6d2bc0c5d9f20c9694049 |
| outputs | outputs/zhongcheng-wenshang-wechat-platform-evidence-template.md | YES | 3378 | 9b8bee377a9f625d715d27abcbf5c924862b371bcce4f8d2c218154eb445b11c |
| outputs | outputs/zhongcheng-wenshang-wechat-platform-evidence-gate.md | YES | 2573 | 32983e0a8c96a3d46140ef2ae329af449f377a26e79975e7e04269dda39b72e6 |
| outputs | outputs/zhongcheng-wenshang-data-protection-evidence-template.md | YES | 3488 | e28d9d36237e471d761a2aa82e4947c25fc944540fd4b1249daf2d8f49f0ea26 |
| outputs | outputs/zhongcheng-wenshang-data-protection-evidence-gate.md | YES | 2679 | d48c36eda9dac86ee92cb3a409bcb20a6e84df3557ff60bd0e8a6314d9e3b353 |
| outputs | outputs/zhongcheng-wenshang-ci-readiness-gate.md | YES | 2019 | 0a93d6cf7244adce7cc18d56a385379c35c5e36a7e6af533f0b3eb2534e3391b |
| outputs | outputs/zhongcheng-wenshang-release-provenance-report.md | YES | 3856 | 8f4577005fc0d3c724aed8866ec78a221f8060ccc462f850db512501e091c6ee |
| outputs | outputs/zhongcheng-wenshang-evidence-intake-checklist.md | YES | 12491 | 97fb1d614d5a8efa7248b774fb6277f720e8d6af0d2fa8b7858a077e2645768d |
| outputs | outputs/zhongcheng-wenshang-evidence-intake-status-report.md | YES | 9748 | 11eb2c17d31b1350b1aefce23c63a6727596dbac514047ebcdac23e530101197 |

## Boundary

- This is a handoff integrity control, not a production readiness claim.
- Any changed artifact after this report must be regenerated before handoff.
- Volatile rollup reports, including the unified gate, dashboard, and final readiness gate, are intentionally excluded because they are regenerated during the same command chain.
- Source control readiness, release provenance, WeChat evidence, backend smoke, and legal/privacy sign-off remain separate gates.
- The external blocker dependency map only proves blocker ownership and evidence routing; it does not clear any external blocker.
- The repository secret redaction guard only proves static handoff hygiene for the current repository artifact; it does not prove real infrastructure readiness.
- The pilot metrics evidence gate only proves measurement evidence is structured and reviewed; it does not approve PMF or production readiness by itself.
- The data protection runbook gate only proves a rehearsal procedure exists; it does not prove real backup, restore, monitoring, retention, or incident evidence.
- The WeChat platform runbook gate only proves a submission procedure exists; it does not prove real WeChat AppID, domain, privacy guide, upload, or platform evidence.

