# Zhongcheng Wenshang Handoff Artifact Manifest Gate

Generated at: 2026-06-24T04:54:16.363Z

Conclusion: HANDOFF_MANIFEST_READY

This gate proves that the named handoff artifacts exist and records SHA-256 checksums for them. It does not prove that the product is pilot-ready, deployed, legally approved, or connected to real WeChat infrastructure.

## Summary

- Artifact count: 134
- Missing count: 0
- Manifest JSON: outputs/zhongcheng-wenshang-handoff-artifact-manifest.json

## Artifacts

| Group | Path | Exists | Bytes | SHA-256 |
|---|---|---|---:|---|
| root | AGENTS.md | YES | 3833 | 71c07e4fdca5f8865580a329079e7b572c2e66c564bdbe0d863bee995a10b875 |
| root | scripts/verify.ps1 | YES | 4826 | bc229bbc293afe242ccdfb84f39f955f8049ae28f81816bdd85759aa16a613e0 |
| root | .github/workflows/trial-readiness.yml | YES | 1597 | 22c003a3f66cdbe127467220e6163928ae9515aaf076b92c52af849fda70d00c |
| api | work/zhongcheng-wenshang-api/package.json | YES | 2586 | e44661880e54d5f0c948f35308487d4207201e485e936029ed304428fd006997 |
| api | work/zhongcheng-wenshang-api/src/server.mjs | YES | 1488 | cd01ee9393807e115c13ffc1db631aa6d6a484caa6796f1034a55694753c336f |
| api | work/zhongcheng-wenshang-api/src/services/mvpService.mjs | YES | 17388 | f23fa1937952357152ca75ee1ca0949669c2689095a6145c6da4627c0aec4973 |
| api | work/zhongcheng-wenshang-api/src/data/postgresRepositories.mjs | YES | 33059 | a0c4b531e7a51294ff0b90b66c8a409cb1bb6a3bfa8ae48088a21d457c000687 |
| api | work/zhongcheng-wenshang-api/tests/api.test.mjs | YES | 27846 | caaef5802405430858384c8576bdb167d66857ed41204c0cff63ace685aa8998 |
| api | work/zhongcheng-wenshang-api/Dockerfile | YES | 670 | f3a2eab028298a6def49e2183a3c58d27076d13802e611ae41f757ddfac33612 |
| api | work/zhongcheng-wenshang-api/.env.trial.example | YES | 1211 | 44008861aabe759a9b3f72568df147ae57569beef53de30ee61af11e23a1b993 |
| api | work/zhongcheng-wenshang-api/docs/trial-deployment-handoff.md | YES | 8960 | f54708c661e130cc53eebe9f204aa4e62af6c16cb73266582561578ee20c4d52 |
| api | work/zhongcheng-wenshang-api/docs/trial-config-handoff.md | YES | 5066 | c00d6cb3584da02c968e6bfb700b9a1a23b1648f7fc6085e771cf70f3134d17c |
| api | work/zhongcheng-wenshang-api/docs/backup-restore-drill.md | YES | 3774 | 8a5f903a3b220ea951e690ada40a43236e5f2d92b62f5884b05355e0603f673e |
| api | work/zhongcheng-wenshang-api/docs/container-deployment.md | YES | 2890 | 6f91574f35c7766947783761479767ef0a9f39fa95d2156d4e8a0b50fbb89b5b |
| api | work/zhongcheng-wenshang-api/docs/data-protection-trial-runbook.md | YES | 7891 | 93e8b48f3435e0ced05a23b8a9f9e8320535bdb6b217107352b479ab7687b62f |
| api | work/zhongcheng-wenshang-api/db/README.md | YES | 2581 | 4ccd548394229b6ba22aef5c2ec64cb7ce8c591a4bca7704ac73d097346d38c3 |
| api | work/zhongcheng-wenshang-api/src/data/migrationRunner.mjs | YES | 1406 | d6698abe77a453d15c30b13c935ffeb2841a993e8fdad4b7fd07bab567bee942 |
| api | work/zhongcheng-wenshang-api/scripts/verify-database-handoff.mjs | YES | 7295 | 812885068a299df94b10830a1e89fcfae5378d1d5affc59d07aaff70a4ecd459 |
| api | work/zhongcheng-wenshang-api/scripts/verify-api-contract-collection.mjs | YES | 6481 | efee2ec1afdf89f49ff4ca697d3ab402b133af92db2bd3e86701dcfc3c5857d8 |
| api | work/zhongcheng-wenshang-api/scripts/verify-wechat-login-chain.mjs | YES | 4634 | bb276b331e3d98a284d407a08c32aa0779290f229b980679d02795cbe70309f2 |
| api | work/zhongcheng-wenshang-api/scripts/verify-observability-handoff.mjs | YES | 4347 | 1c9b5a340083f3bc7971304aedb1814d2b9e72cb27d2edcd8b2ee1e0340c439c |
| api | work/zhongcheng-wenshang-api/scripts/verify-http-security-headers.mjs | YES | 4209 | 0c2a15166917e90746d29880a354f988724a480ba5796262bc4b685fdae0c824 |
| api | work/zhongcheng-wenshang-api/scripts/verify-trial-config-handoff.mjs | YES | 6644 | 71a4c020d23ba871671b1d5e0c53d13540771dac465758b9f5b379d7514443fc |
| api | work/zhongcheng-wenshang-api/scripts/verify-backup-restore-drill.mjs | YES | 5434 | a434f61e031dc6ed6704a38faeb735bc09a4b9d8fa60b6e10c67786f86375dad |
| miniapp | work/zhongcheng-wenshang-miniapp/app.json | YES | 996 | ce06a460104df9b85a8bda3beb52c5d364515809c02f337ab9ce2df42cdd7743 |
| miniapp | work/zhongcheng-wenshang-miniapp/project.config.json | YES | 549 | d19006231cf3e0b49133b16a2c2085ce85e3e66af06ec40f6d3e2f4a329caaa2 |
| miniapp | work/zhongcheng-wenshang-miniapp/config/env.js | YES | 580 | 65f98eab0b7d87a150feca248f8564329205645365bbd4b36a3ce099826f54c1 |
| miniapp | work/zhongcheng-wenshang-miniapp/services/data/mvp-data-source.js | YES | 10143 | c665ae96bb11798238ea0acbf380f40c3748940f16df64e10ef93d382c8f9e15 |
| miniapp | work/zhongcheng-wenshang-miniapp/services/api/client.js | YES | 1023 | fbe16a8162ec4bcb9fcc30ff57fe1b7af0f57e5a85952e0e1ec5a28290fe99ca |
| miniapp | work/zhongcheng-wenshang-miniapp/services/api/contracts.js | YES | 3894 | b791a0baac815d4726bd03c3138022a355361a03a5fc564ea56f8fdd9e9d43e7 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/api-flow-check.mjs | YES | 13871 | 4849fbeb4916890c7bf9aa1353f29fd110f3daea345cd88884e13706a722dd8d |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-miniapp-api-contract-alignment.mjs | YES | 6680 | c20fce87d20c0affdbed0786e46ce189059bf16080cd995a0cf3125bbc7a62e0 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-mock-fallback-boundary.mjs | YES | 3730 | f6db50e479a80460c5e39d7120337c6c71e03d0ac7182492038a6e5c164b1b21 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-dev-login-boundary.mjs | YES | 3620 | 348cbca751473c9b110ca65f10bde549fd504d3405a0183bf858cab2bcbab253 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-operations-rehearsal.mjs | YES | 5075 | 71b58d837432a773dfed9aacfa30096a403ddf3dd8bd3b65629cfa1a7f6ad7a5 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-compliance-copy-guard.mjs | YES | 5732 | 85fcaeae4a7136bee9629227d55d9300fa2b94aade12e13f152defb7fb815f56 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-external-blocker-dependency-map.mjs | YES | 12882 | 8cc205e1571d04ad139e8be05ca448418da729a6fc7e639d565dda33b3800f49 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-first-event-sop-pack.mjs | YES | 3468 | 6962d6af170aa44a5e4ba8ec61ca1cb5ebd3f5e15a90324e7aa0978131612f3f |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-operations-first-event-runbook.mjs | YES | 6040 | 1846363c499fb3740f291b6e1c190b389dc9871c7083a146f98f9136c7f54fb0 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-repository-secret-redaction-guard.mjs | YES | 8929 | 70ed26ea5cb56de612664811e1ffe59d14c4069ed274f2b121f650c2a4623e96 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-pilot-metrics-evidence.mjs | YES | 9902 | eff91af2976f2976a74052cc97b1930598591489501fe838eecbe968c33c36f8 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-data-protection-runbook.mjs | YES | 5134 | 7dd3af92e5d7c7618a01cb184dfd9f6fefb52285b1623e7547762699a521f413 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-wechat-platform-runbook.mjs | YES | 5393 | e15bab18b32a3301daf22dd58ad719e5a6c57834d89036a3013f620d6a48a448 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-legal-privacy-wording-pack.mjs | YES | 5561 | 61519eb451dcc762257f923dc7dc488a79828cac22ed2768733ea8a9a9431224 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-remote-repository-handoff-runbook.mjs | YES | 5473 | 959f4cb6ff148924ac89e6330f1640df667d315c9343f1ab621517d5599d55ee |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-owner-decision-runbook.mjs | YES | 5936 | 13fb9d8c8f9929c4426bb8d0cdba8d95f749f82f957921463402303b99294627 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-technical-deployment-runbook.mjs | YES | 5623 | b2dffb2fa15d9b80bbbea3cceec18a813e941c8846f88968998d269ebc128e0b |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-accepted-evidence-template-pack.mjs | YES | 6295 | 7229860628f2ab5c175505d4640f60b4366717ba4bf81f953fb60fe30e92126d |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-first-pilot-resource-request.mjs | YES | 6506 | c5c03ecbc38c01f8e5957ca6bd5d30dc538f97c6ce3de8bca71408de9371208d |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/run-trial-gates.mjs | YES | 18234 | 9edd0b183fae34a8c2cbd8c1a0ac37d86f35bfb8ead5dfc3471fe0c0e2e6c9c5 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/trial-readiness-audit.mjs | YES | 44373 | 6a4abd9c6a3cb584e613dd1d4b1ab76425d6a1c952ede1095eee80f8e41e0d05 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-business-decision-evidence.mjs | YES | 8430 | c90035fe83d768ec17e8236cb1da79077306b3fc47dc80a02e2189c8844159ba |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-technical-deployment-evidence.mjs | YES | 9463 | b66c62906da0cf3e90c415557784c3f4c3c085e9ba71fa2c0f79f51f14d92956 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-ci-readiness.mjs | YES | 5893 | db18e9519544348fea7e263822584f9f30d6c0a61a3569a57b6ce6068e8cb976 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-source-control-readiness.mjs | YES | 6714 | d4dc47716783fb855a5de92cd23d44c52a7adfe34b2484957873484dba0b2ec5 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-remote-repository-evidence.mjs | YES | 9453 | d3585eba755760743b1ac86301507755f3afd6e51cc9741e45c6d4e00100b8f2 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-wechat-platform-evidence.mjs | YES | 10238 | b90d041f9584e0d34d5855961d2afd314297301e5a11645c544373d3e2cc704f |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-data-protection-evidence.mjs | YES | 10533 | c35c37c22da5a0c1b9fea1946d6ff888a4086294cce9af405767566018d11352 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-legal-privacy-signoff.mjs | YES | 8302 | e3d9a3fa95b25a191ac099db3e1d87d1a8fb73ea2d67032f0729d2c51171e694 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-operations-first-event.mjs | YES | 8609 | db98b197fde41f9da19ec550e6558c0f9464421f5ea89fb35263daae44cc8679 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/handoff-artifact-manifest.mjs | YES | 17071 | ba1ddf0459057424c78ad26d64487c7111cdfcda0da90bc191b63ea004e121d4 |
| miniapp | work/zhongcheng-wenshang-miniapp/docs/trial-environment-config.md | YES | 2902 | 246bfda249dca7256db42622c04e0d1a1267685c191b7e53970d3b2951b4a9b7 |
| miniapp | work/zhongcheng-wenshang-miniapp/docs/wechat-devtools-trial-runbook.md | YES | 10645 | dc28847a417640c07e64f2ebf46224fab4a4c721fe767fe1493f2ba22185e6a4 |
| miniapp | work/zhongcheng-wenshang-miniapp/docs/wechat-platform-submission-runbook.md | YES | 7000 | cd271f1802778b4cb875673837630be29b5a29fbfc372c64556cfe1316bae428 |
| outputs | outputs/zhongcheng-wenshang-final-prd.md | YES | 10710 | d75c256f19a70b316e15a4837584652b997e15070e7b2a1bb3d8165a953fc304 |
| outputs | outputs/zhongcheng-wenshang-user-journeys.md | YES | 7481 | 40e65a715b8f0ab7f8f96bb1387bd1c1222f4f0dd2971ff574045005582439b4 |
| outputs | outputs/zhongcheng-wenshang-role-permissions.md | YES | 7436 | 7faaef3f9967d4cd0c7e8a6f441a903955921ae436144a6ca1761f42ae59241b |
| outputs | outputs/zhongcheng-wenshang-technical-architecture.md | YES | 6633 | ec782e87c4b0410e1710d70711d82bce9928ae0c3a6c75d7d344fb30e34a178c |
| outputs | outputs/zhongcheng-wenshang-database-schema.md | YES | 13090 | 3350f1b3ceffba3e00e4056bccb83a384a24ed6b18bfa1b9dc66413ebf98c5e9 |
| outputs | outputs/zhongcheng-wenshang-api-spec.md | YES | 12260 | ffcf82ed4f8de8a6046989f3e6175f2ef6244c368ff43a906accc1590848bf5f |
| outputs | outputs/zhongcheng-wenshang-miniapp-migration-plan.md | YES | 6639 | ce33a683b6c366ffe855ed0376782d152524a48718d7e874a3864b9e07d3416c |
| outputs | outputs/zhongcheng-wenshang-launch-readiness-review.md | YES | 3020 | 6d25bc0f794f86c4fc5a2cf050f8c63d8662fabcce96fe4f2a56e079e46bee46 |
| outputs | outputs/zhongcheng-wenshang-pilot-ops-playbook.md | YES | 2520 | a27b2339aa99bb6bd40c815038be157201370b8d187838e8f4f16a40050fe4d2 |
| outputs | outputs/zhongcheng-wenshang-compliance-review.md | YES | 2020 | 3436c8c2da8a712a9e03c06871268af7850a1aabb052bbeb3214539d0a7a745e |
| outputs | outputs/zhongcheng-wenshang-development-backlog.md | YES | 7170 | a6f83508708ef58b95f173480259050a38c91cab5fabfd8611b482f307844766 |
| outputs | outputs/zhongcheng-wenshang-next-30-days-plan.md | YES | 1859 | ca7e5a3ae2cd19a18b200921227b2078ee0665d77ea7a6dee7544f6f700cd1c3 |
| outputs | outputs/zhongcheng-wenshang-business-decision-evidence-template.md | YES | 2082 | fa15027dd619858f664a37496b82122fc54f87e8d81232613582ef49c5b01125 |
| outputs | outputs/zhongcheng-wenshang-business-decision-gate.md | YES | 2424 | 5819597da8a0f4fed4873b1d3bbfd0b83ed09fb6f95f7c47574549c73e623f7e |
| outputs | outputs/zhongcheng-wenshang-owner-decision-evidence-runbook.md | YES | 7484 | b8556b1dd664f8ac95ee53b37bbc4360cc28e13f588912edea6e964b31662650 |
| outputs | outputs/zhongcheng-wenshang-owner-decision-runbook-gate.md | YES | 1434 | 3299762dabfbc30b5003fe74e14ea1a0244c1f4c86ad4aaaf5c7132107a4c923 |
| outputs | outputs/zhongcheng-wenshang-technical-deployment-evidence-template.md | YES | 2547 | 3d21c2632ffcb31e6ce5460aa1a050f4d3e73ccf8a0abe0a93aaba4502a9eede |
| outputs | outputs/zhongcheng-wenshang-technical-deployment-evidence-gate.md | YES | 2537 | 348f3a6899d404e657ccddc767c7ca4d9dbdccd9d024983cf44305357c1ef347 |
| outputs | outputs/zhongcheng-wenshang-technical-deployment-evidence-runbook.md | YES | 6472 | c2a9e00444c81e7de1d938f4c5aea2ed1e4a78f892a2c69988792d05bd796e18 |
| outputs | outputs/zhongcheng-wenshang-technical-deployment-runbook-gate.md | YES | 1527 | 06b5d663aaa6e41e0643e9745448259ee81419f33e79cfdc14ad40540d0da5fb |
| outputs | outputs/zhongcheng-wenshang-technical-go-live-handoff-pack.md | YES | 6565 | ef760b9902ab4ea019c6280dda901170a808a594a823155c8d3118cacdcb2443 |
| outputs | outputs/zhongcheng-wenshang-technical-go-live-handoff-gate.md | YES | 1435 | e50d8b15295910b23dc93e84bf90aaa5202954345433b422ee5556eeb336ac19 |
| outputs | outputs/zhongcheng-wenshang-database-handoff-gate.md | YES | 2566 | 215ff96b6a354cc1b8bcaca4ddda23e3df664913f0e086540150457b487f6767 |
| outputs | outputs/zhongcheng-wenshang-api-contract-collection.json | YES | 12389 | 49ce99b4e6805ba17df74971545fe3429b25d5b0576c888f5b2c91ebfc9da24a |
| outputs | outputs/zhongcheng-wenshang-api-contract-collection-gate.md | YES | 983 | 09a4f8d24ba744d576bcd62f4599177a4a2bebf4063be1d6a1dc0e98b0ddd926 |
| outputs | outputs/zhongcheng-wenshang-wechat-login-chain-gate.md | YES | 2039 | 67bfe1e1a625f10bdd406d1ce125c78fc48e3cc7efef13f1c2b9bea93ace01a0 |
| outputs | outputs/zhongcheng-wenshang-api-observability-handoff-gate.md | YES | 1926 | 3a1b90c322256b9ed2a6beceae7958fb15f2a22cdd736c7cb10006a538612b32 |
| outputs | outputs/zhongcheng-wenshang-http-security-headers-gate.md | YES | 1769 | c93cdaa18bd063cf485362ead22957a1a204132ff10a59f0ce20ceca35b8794c |
| outputs | outputs/zhongcheng-wenshang-trial-config-handoff-gate.md | YES | 2591 | 7978f9c0f56c91888d8f835d8fee920e39639ed5f91377c097c5dac3f995e0ea |
| outputs | outputs/zhongcheng-wenshang-backup-restore-drill-gate.md | YES | 1935 | 74ba5d49e624c24028fd4209060003bfae4faec1c7580a6a9dc687b19fa1e008 |
| outputs | outputs/zhongcheng-wenshang-miniapp-api-contract-alignment-gate.md | YES | 1053 | 6628723abba13fb7cde839b6a687e2f91be2dbad88e54b34e06c9c784f8e75ad |
| outputs | outputs/zhongcheng-wenshang-mock-fallback-boundary-gate.md | YES | 1144 | 42eda8d725bbc43b88f39665b22d14496e03c947b1d67ceffdcdf4d26044acbd |
| outputs | outputs/zhongcheng-wenshang-dev-login-boundary-gate.md | YES | 1062 | 9446741b3403130b9448fff242107181d7aebf9ab4a371e7bcf5cdb08bcf0de2 |
| outputs | outputs/zhongcheng-wenshang-legal-privacy-signoff-template.md | YES | 2193 | 1f8755e5c43eef21d032aa28874a9b8ca48d41bc1d5b6de2f8e6eb6012b2cf53 |
| outputs | outputs/zhongcheng-wenshang-legal-privacy-signoff-gate.md | YES | 2433 | 97a49bf5d84aa055ebbf10878c8eae40a6c7558f5565d684355c56d5aefa9dbd |
| outputs | outputs/zhongcheng-wenshang-legal-privacy-wording-pack.md | YES | 9854 | 9737cdfbcf70f20330b1313f61d6fca8312754a17c8d17e16671b60f236d88c7 |
| outputs | outputs/zhongcheng-wenshang-legal-privacy-wording-pack-gate.md | YES | 1473 | b561a42cd087768292d4ee6caaf5a491bc243339ea9c9795c5fd471848b1c224 |
| outputs | outputs/zhongcheng-wenshang-operations-first-event-evidence-template.md | YES | 1895 | bb54506626175e1fcf38549e29c21ac020ed57a8ff6e0986c2b74deff4173e76 |
| outputs | outputs/zhongcheng-wenshang-operations-first-event-gate.md | YES | 2337 | 6bc62e1d8630ec68c15ed0640de014274387e2a5ac42a25790b0db5e19b4af27 |
| outputs | outputs/zhongcheng-wenshang-operations-first-event-evidence-runbook.md | YES | 7920 | c5601b28ec8ad74b8ec34fd762eec768935e783ab98102d5b259324c033adb0a |
| outputs | outputs/zhongcheng-wenshang-operations-first-event-runbook-gate.md | YES | 1487 | 22fab6d2aa26c3f5f6079063c85322e8b2567dda5095becc610bb169f1720757 |
| outputs | outputs/zhongcheng-wenshang-operations-rehearsal-gate.md | YES | 2007 | 70d98a8eac6d3603a49e77ff3a647e54556ec6f581252f3b76c8294a52648701 |
| outputs | outputs/zhongcheng-wenshang-compliance-copy-gate.md | YES | 1897 | 3633a88bf3c264e09bbd804bbe3f30502dc2d2be5bcddf2592f47d274e4878bc |
| outputs | outputs/zhongcheng-wenshang-external-blocker-dependency-map-gate.md | YES | 7962 | 594508c51b31f33e714a80b343272a69b81e863240cb8052f220c96d8b12fa5b |
| outputs | outputs/zhongcheng-wenshang-first-event-sop-pack.md | YES | 7383 | f19774a8a4498824b317a11918798a1980a47d5186586fa951840a40f3860790 |
| outputs | outputs/zhongcheng-wenshang-first-event-sop-pack-gate.md | YES | 1535 | 450b9277f023d98a551674c024d21c80f595fc4edca6c00ffbbeb0889168caa9 |
| outputs | outputs/zhongcheng-wenshang-repository-secret-redaction-gate.md | YES | 2457 | b2d6f319938ff89a84111b739a43e783863bca515eebcb7f774891192ba90135 |
| outputs | outputs/zhongcheng-wenshang-pilot-metrics-evidence-template.md | YES | 4423 | 8085295ea8bef6d50df85f1093f476cb4692536fde13642d041c32da2c224f81 |
| outputs | outputs/zhongcheng-wenshang-pilot-metrics-evidence-gate.md | YES | 2746 | 8362bbc521fdd34f6a154da2dc4a4c6690bf4b3b2c2fc8f8869a230ab9b3d179 |
| outputs | outputs/zhongcheng-wenshang-data-protection-runbook-gate.md | YES | 1443 | 9a6fafd5db4239fced17092935d1766e7db61c96bfe25a32582cb6c6d5ef6188 |
| outputs | outputs/zhongcheng-wenshang-wechat-platform-runbook-gate.md | YES | 1373 | 91909aae80dbdaf43c7de24e73373b3abf0b6c16737e7e115a442262497961fe |
| outputs | outputs/zhongcheng-wenshang-release-review-packet-index.md | YES | 26968 | 051a7d992103ddf1283d2288fd5d928c0f5e70f4c2e26f649d3aa7d2da0c2845 |
| outputs | outputs/zhongcheng-wenshang-source-control-readiness-gate.md | YES | 5621 | 394a13821592c4edadc886e7b04773a104f9f68221e745b4475bdaad8c64e9dd |
| outputs | outputs/zhongcheng-wenshang-remote-repository-evidence-template.md | YES | 2546 | 007ab153d051c43fbe0266ca9a5660b3328ff059c65098934bf6268c6bea6cf5 |
| outputs | outputs/zhongcheng-wenshang-remote-repository-evidence-gate.md | YES | 2536 | 70e306fcb23ee43e4170d3cd7933b06b97d036dd8dffbfdaa96e42eb6a316e66 |
| outputs | outputs/zhongcheng-wenshang-remote-repository-handoff-runbook.md | YES | 6174 | 85c569768f6c3788c3c8ea182c14c871c36cd67a4a74f499e6d93dd223d1f67d |
| outputs | outputs/zhongcheng-wenshang-remote-repository-handoff-runbook-gate.md | YES | 1438 | c393366017602c05400b151a1c52a9a346efbfd635ee54b38d2129e9b5f65bf8 |
| outputs | outputs/zhongcheng-wenshang-wechat-platform-evidence-template.md | YES | 3378 | 9b8bee377a9f625d715d27abcbf5c924862b371bcce4f8d2c218154eb445b11c |
| outputs | outputs/zhongcheng-wenshang-wechat-platform-evidence-gate.md | YES | 2637 | 8ecd0cddf0aa0c554b30243f61ef7ebed5f0e916071e9a00ab825bb9cc873181 |
| outputs | outputs/zhongcheng-wenshang-data-protection-evidence-template.md | YES | 3488 | e28d9d36237e471d761a2aa82e4947c25fc944540fd4b1249daf2d8f49f0ea26 |
| outputs | outputs/zhongcheng-wenshang-data-protection-evidence-gate.md | YES | 2808 | 73b3f6b4b6e5df30a5d5b81bc145d59d8b100f9a7c03907a4f4802875dff0bb0 |
| outputs | outputs/zhongcheng-wenshang-ci-readiness-gate.md | YES | 2019 | 1b4bcc84e8f0d62e4723f9bb90de3bfe9518d79fdc2a7a7ddd1042088f603421 |
| outputs | outputs/zhongcheng-wenshang-release-provenance-report.md | YES | 8324 | 3aeb6445870efc5405bf6112fdcf68c1dcbc14cf3a307ebf55f4263df80b8808 |
| outputs | outputs/zhongcheng-wenshang-evidence-intake-checklist.md | YES | 12491 | 97fb1d614d5a8efa7248b774fb6277f720e8d6af0d2fa8b7858a077e2645768d |
| outputs | outputs/zhongcheng-wenshang-evidence-intake-status-report.md | YES | 22269 | 403cd114f20043e3c282473a9a1505aab4b4f9d97251bdb64afcbc32b9d8b412 |
| outputs | outputs/zhongcheng-wenshang-accepted-evidence-template-pack.md | YES | 6393 | 3b14e7fd4579a89b47e01b9845c291ebb84abd3dc3ac5702e0a7cddfcc548298 |
| outputs | outputs/zhongcheng-wenshang-accepted-evidence-template-pack-gate.md | YES | 2636 | 8a068d85a07b586e0e474ee1d2fa5ac131aec8589ddcd420bc80dd400a01b3e0 |
| outputs | outputs/zhongcheng-wenshang-first-pilot-resource-request.md | YES | 8305 | a34649eccc8f4833e332153e46d53b1c4e8fde14ea21aa5a3247fd36cc32c1f9 |
| outputs | outputs/zhongcheng-wenshang-first-pilot-resource-request-gate.md | YES | 1520 | 73823312f3a50f9d91e2918a82dd45e71e1b5abe7a4c1b2d435af1e265e8a77d |
| outputs | outputs/zhongcheng-wenshang-fake-evidence-sample-pack.md | YES | 1515 | ded0bb3ff4ac0c74d52e4c616e817dc5183db89833a4e976441da983d11bf397 |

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
- The legal/privacy wording pack gate only proves review-preparation wording exists; it does not prove legal/privacy sign-off.
- The remote repository handoff runbook gate only proves a source-control handoff procedure exists; it does not prove a remote repository, branch protection, access, or CI run URL.
- The first pilot resource request gate only proves an owner-facing external resource checklist exists; it does not prove any external evidence has been supplied.
- The API contract collection gate only proves implemented route documentation is machine-checkable; it does not prove deployment or pilot readiness.
- The WeChat login chain gate only proves local backend structure and auth-response leak controls; it does not prove a real AppID, WeChat platform setup, deployed HTTPS backend, or phone login evidence.
- The API observability handoff gate only proves local requestId and structured-log handoff controls; it does not prove cloud monitoring, alerts, log retention, or incident response evidence.
- The HTTP security headers gate only proves local no-store, nosniff, and no-referrer header controls; it does not prove HTTPS, platform approval, legal/privacy approval, or production security review.
- The trial config handoff gate only proves the repository contains a reviewable configuration checklist and verifier; it does not prove real secrets, deployment, smoke evidence, or platform approval.
- The backup restore drill gate only proves a technical rehearsal pack exists; it does not prove real backup, restore, RTO/RPO, or data-protection evidence.
- The miniapp API contract alignment gate only proves native miniapp wrappers align with the implemented API contract; it does not prove WeChat login, deployment, or pilot readiness.
- The mock fallback boundary gate only proves development mock fallback fails closed outside allowed environments; it does not prove real backend availability.
- The dev login boundary gate only proves development login fails closed outside allowed environments; it does not prove real WeChat login readiness.

