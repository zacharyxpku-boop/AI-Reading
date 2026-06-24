# Zhongcheng Wenshang Handoff Artifact Manifest Gate

Generated at: 2026-06-24T05:45:18.664Z

Conclusion: HANDOFF_MANIFEST_READY

This gate proves that the named handoff artifacts exist and records SHA-256 checksums for them. It does not prove that the product is pilot-ready, deployed, legally approved, or connected to real WeChat infrastructure.

## Summary

- Artifact count: 147
- Missing count: 0
- Manifest JSON: outputs/zhongcheng-wenshang-handoff-artifact-manifest.json

## Artifacts

| Group | Path | Exists | Bytes | SHA-256 |
|---|---|---|---:|---|
| root | AGENTS.md | YES | 3833 | 71c07e4fdca5f8865580a329079e7b572c2e66c564bdbe0d863bee995a10b875 |
| root | scripts/verify.ps1 | YES | 5220 | afe84f242959412abea8ff2d0a955cacfa8f0139f4229a2a8696b09db433a959 |
| root | .github/workflows/trial-readiness.yml | YES | 1597 | 22c003a3f66cdbe127467220e6163928ae9515aaf076b92c52af849fda70d00c |
| api | work/zhongcheng-wenshang-api/package.json | YES | 2985 | f544d766c7845fdf5139bdfda200b12e3f158c6d4a8cff678ac305cbd34530d2 |
| api | work/zhongcheng-wenshang-api/src/server.mjs | YES | 1515 | 1db5afba354ca93edfee2d2992d900567e2a77384a1a6ba9a55e7c3503953107 |
| api | work/zhongcheng-wenshang-api/src/services/mvpService.mjs | YES | 17388 | f23fa1937952357152ca75ee1ca0949669c2689095a6145c6da4627c0aec4973 |
| api | work/zhongcheng-wenshang-api/src/data/postgresRepositories.mjs | YES | 33059 | a0c4b531e7a51294ff0b90b66c8a409cb1bb6a3bfa8ae48088a21d457c000687 |
| api | work/zhongcheng-wenshang-api/tests/api.test.mjs | YES | 28214 | a5f429adf26b546c978697c18211272993dde549097b44e5523530206fb4d8ae |
| api | work/zhongcheng-wenshang-api/Dockerfile | YES | 670 | f3a2eab028298a6def49e2183a3c58d27076d13802e611ae41f757ddfac33612 |
| api | work/zhongcheng-wenshang-api/compose.trial.example.yml | YES | 1966 | 55789217215b12f23ab81216d1540a05337a9a7ad8a4ea9c6199c2a5655f65e2 |
| api | work/zhongcheng-wenshang-api/.env.trial.example | YES | 1211 | 44008861aabe759a9b3f72568df147ae57569beef53de30ee61af11e23a1b993 |
| api | work/zhongcheng-wenshang-api/docs/trial-deployment-handoff.md | YES | 10228 | ae10d07c48210b48fe9352b09b164c8080d58f92e5ff2176c7a8c35532ddce20 |
| api | work/zhongcheng-wenshang-api/docs/trial-config-handoff.md | YES | 5481 | f4dc788afaff4c43667dd82db5789fadfdb93e2eee07332479013130831286f9 |
| api | work/zhongcheng-wenshang-api/docs/backup-restore-drill.md | YES | 3774 | 8a5f903a3b220ea951e690ada40a43236e5f2d92b62f5884b05355e0603f673e |
| api | work/zhongcheng-wenshang-api/docs/container-deployment.md | YES | 3717 | c015b890239a7df3505bbd8da205b4e74c5caeb153f2e000b32d7b446ae2542f |
| api | work/zhongcheng-wenshang-api/docs/data-protection-trial-runbook.md | YES | 7891 | 93e8b48f3435e0ced05a23b8a9f9e8320535bdb6b217107352b479ab7687b62f |
| api | work/zhongcheng-wenshang-api/db/README.md | YES | 2581 | 4ccd548394229b6ba22aef5c2ec64cb7ce8c591a4bca7704ac73d097346d38c3 |
| api | work/zhongcheng-wenshang-api/src/data/migrationRunner.mjs | YES | 1406 | d6698abe77a453d15c30b13c935ffeb2841a993e8fdad4b7fd07bab567bee942 |
| api | work/zhongcheng-wenshang-api/scripts/verify-database-handoff.mjs | YES | 7295 | 812885068a299df94b10830a1e89fcfae5378d1d5affc59d07aaff70a4ecd459 |
| api | work/zhongcheng-wenshang-api/scripts/verify-api-contract-collection.mjs | YES | 6673 | 23a51360b998b502394f3b26db3388d7f4fa776bc5798cbb875cb6b99cdbdd79 |
| api | work/zhongcheng-wenshang-api/scripts/verify-wechat-login-chain.mjs | YES | 4634 | bb276b331e3d98a284d407a08c32aa0779290f229b980679d02795cbe70309f2 |
| api | work/zhongcheng-wenshang-api/scripts/verify-observability-handoff.mjs | YES | 4347 | 1c9b5a340083f3bc7971304aedb1814d2b9e72cb27d2edcd8b2ee1e0340c439c |
| api | work/zhongcheng-wenshang-api/scripts/verify-http-security-headers.mjs | YES | 4209 | 0c2a15166917e90746d29880a354f988724a480ba5796262bc4b685fdae0c824 |
| api | work/zhongcheng-wenshang-api/scripts/verify-trial-config-handoff.mjs | YES | 7428 | 8d0be4ad9e37e39aa0082be321d7f9759855dfe7479fc93688bdc5158fa3b3a4 |
| api | work/zhongcheng-wenshang-api/scripts/verify-trial-env-file.mjs | YES | 8735 | 6aef65b648bb262d7f8d3b3dbad5d83e11bf1589004c6da7944c2f706818e8b2 |
| api | work/zhongcheng-wenshang-api/scripts/verify-backup-restore-drill.mjs | YES | 5434 | a434f61e031dc6ed6704a38faeb735bc09a4b9d8fa60b6e10c67786f86375dad |
| api | work/zhongcheng-wenshang-api/scripts/verify-trial-compose.mjs | YES | 5509 | f9a7d045e9f433c971b4789815e7d248269e7134cf361e5049666c71bcc178bf |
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
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-pilot-metrics-runbook.mjs | YES | 6490 | 179d369318ebb528435e9d367ed135facc4b54f4a9202b10b476de854a64688f |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-data-protection-runbook.mjs | YES | 5134 | 7dd3af92e5d7c7618a01cb184dfd9f6fefb52285b1623e7547762699a521f413 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-wechat-platform-runbook.mjs | YES | 5393 | e15bab18b32a3301daf22dd58ad719e5a6c57834d89036a3013f620d6a48a448 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-legal-privacy-wording-pack.mjs | YES | 5561 | 61519eb451dcc762257f923dc7dc488a79828cac22ed2768733ea8a9a9431224 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-remote-repository-handoff-runbook.mjs | YES | 5473 | 959f4cb6ff148924ac89e6330f1640df667d315c9343f1ab621517d5599d55ee |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-owner-decision-runbook.mjs | YES | 5936 | 13fb9d8c8f9929c4426bb8d0cdba8d95f749f82f957921463402303b99294627 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-technical-deployment-runbook.mjs | YES | 5623 | b2dffb2fa15d9b80bbbea3cceec18a813e941c8846f88968998d269ebc128e0b |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-accepted-evidence-template-pack.mjs | YES | 6295 | 7229860628f2ab5c175505d4640f60b4366717ba4bf81f953fb60fe30e92126d |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-first-pilot-resource-request.mjs | YES | 6506 | c5c03ecbc38c01f8e5957ca6bd5d30dc538f97c6ce3de8bca71408de9371208d |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-owner-evidence-workbench.mjs | YES | 7455 | 0dbacf3b871c5de22a9298b9440abf75ae75a3a689602c2f0cea6be18adc4681 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-release-review-packet.mjs | YES | 6772 | 257725f80e3badfe525719a9543c4cf9c758f728f0245a5e1faf80fd6f1b5ac5 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/run-trial-gates.mjs | YES | 20090 | f9e31fa1d47c94a46cd7f8bbff6b4746623cfaaba1653d3d2e8f0eec714946ba |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/trial-readiness-audit.mjs | YES | 47092 | 9d3d7fe90e81e02d2068a1474ecf46876c1d8636a39bd6b05a5fd66a9d28ae1b |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-business-decision-evidence.mjs | YES | 8430 | c90035fe83d768ec17e8236cb1da79077306b3fc47dc80a02e2189c8844159ba |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-technical-deployment-evidence.mjs | YES | 9463 | b66c62906da0cf3e90c415557784c3f4c3c085e9ba71fa2c0f79f51f14d92956 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-ci-readiness.mjs | YES | 5893 | db18e9519544348fea7e263822584f9f30d6c0a61a3569a57b6ce6068e8cb976 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-source-control-readiness.mjs | YES | 6714 | d4dc47716783fb855a5de92cd23d44c52a7adfe34b2484957873484dba0b2ec5 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-remote-repository-evidence.mjs | YES | 9453 | d3585eba755760743b1ac86301507755f3afd6e51cc9741e45c6d4e00100b8f2 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-wechat-platform-evidence.mjs | YES | 10238 | b90d041f9584e0d34d5855961d2afd314297301e5a11645c544373d3e2cc704f |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-data-protection-evidence.mjs | YES | 10533 | c35c37c22da5a0c1b9fea1946d6ff888a4086294cce9af405767566018d11352 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-legal-privacy-signoff.mjs | YES | 8302 | e3d9a3fa95b25a191ac099db3e1d87d1a8fb73ea2d67032f0729d2c51171e694 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-operations-first-event.mjs | YES | 8609 | db98b197fde41f9da19ec550e6558c0f9464421f5ea89fb35263daae44cc8679 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/handoff-artifact-manifest.mjs | YES | 19021 | a973f86b4b6b4e4c84fe9e9c726d2d330c4ddd671ab49b96ecc97facc0fb22db |
| miniapp | work/zhongcheng-wenshang-miniapp/docs/trial-environment-config.md | YES | 2902 | 246bfda249dca7256db42622c04e0d1a1267685c191b7e53970d3b2951b4a9b7 |
| miniapp | work/zhongcheng-wenshang-miniapp/docs/wechat-devtools-trial-runbook.md | YES | 10645 | dc28847a417640c07e64f2ebf46224fab4a4c721fe767fe1493f2ba22185e6a4 |
| miniapp | work/zhongcheng-wenshang-miniapp/docs/wechat-platform-submission-runbook.md | YES | 7000 | cd271f1802778b4cb875673837630be29b5a29fbfc372c64556cfe1316bae428 |
| outputs | outputs/zhongcheng-wenshang-final-prd.md | YES | 10710 | d75c256f19a70b316e15a4837584652b997e15070e7b2a1bb3d8165a953fc304 |
| outputs | outputs/zhongcheng-wenshang-user-journeys.md | YES | 7481 | 40e65a715b8f0ab7f8f96bb1387bd1c1222f4f0dd2971ff574045005582439b4 |
| outputs | outputs/zhongcheng-wenshang-role-permissions.md | YES | 7436 | 7faaef3f9967d4cd0c7e8a6f441a903955921ae436144a6ca1761f42ae59241b |
| outputs | outputs/zhongcheng-wenshang-technical-architecture.md | YES | 6633 | ec782e87c4b0410e1710d70711d82bce9928ae0c3a6c75d7d344fb30e34a178c |
| outputs | outputs/zhongcheng-wenshang-database-schema.md | YES | 13090 | 3350f1b3ceffba3e00e4056bccb83a384a24ed6b18bfa1b9dc66413ebf98c5e9 |
| outputs | outputs/zhongcheng-wenshang-api-spec.md | YES | 13529 | eeec0a342739a3b2d9706122e68d49bb5881fedd9afab0824cefada1cd7daf3d |
| outputs | outputs/zhongcheng-wenshang-miniapp-migration-plan.md | YES | 6639 | ce33a683b6c366ffe855ed0376782d152524a48718d7e874a3864b9e07d3416c |
| outputs | outputs/zhongcheng-wenshang-launch-readiness-review.md | YES | 3020 | 6d25bc0f794f86c4fc5a2cf050f8c63d8662fabcce96fe4f2a56e079e46bee46 |
| outputs | outputs/zhongcheng-wenshang-pilot-ops-playbook.md | YES | 2520 | a27b2339aa99bb6bd40c815038be157201370b8d187838e8f4f16a40050fe4d2 |
| outputs | outputs/zhongcheng-wenshang-compliance-review.md | YES | 2020 | 3436c8c2da8a712a9e03c06871268af7850a1aabb052bbeb3214539d0a7a745e |
| outputs | outputs/zhongcheng-wenshang-development-backlog.md | YES | 7170 | a6f83508708ef58b95f173480259050a38c91cab5fabfd8611b482f307844766 |
| outputs | outputs/zhongcheng-wenshang-next-30-days-plan.md | YES | 1859 | ca7e5a3ae2cd19a18b200921227b2078ee0665d77ea7a6dee7544f6f700cd1c3 |
| outputs | outputs/zhongcheng-wenshang-business-decision-evidence-template.md | YES | 2082 | fa15027dd619858f664a37496b82122fc54f87e8d81232613582ef49c5b01125 |
| outputs | outputs/zhongcheng-wenshang-business-decision-gate.md | YES | 2424 | 35f22503c69e220f8a2dd2d0ca1f6fd05770aaac996b9e8ab58edefbe45b07dc |
| outputs | outputs/zhongcheng-wenshang-owner-decision-evidence-runbook.md | YES | 7484 | b8556b1dd664f8ac95ee53b37bbc4360cc28e13f588912edea6e964b31662650 |
| outputs | outputs/zhongcheng-wenshang-owner-decision-runbook-gate.md | YES | 1434 | d102b3a975af5da665e27fb267ecdc45741be385b8807561ca810947d535bff0 |
| outputs | outputs/zhongcheng-wenshang-technical-deployment-evidence-template.md | YES | 2547 | 3d21c2632ffcb31e6ce5460aa1a050f4d3e73ccf8a0abe0a93aaba4502a9eede |
| outputs | outputs/zhongcheng-wenshang-technical-deployment-evidence-gate.md | YES | 2537 | d024a29b9a7a8288fad98f0d0e8a35b58762069ad5c94b5f7571b434b9e8bec4 |
| outputs | outputs/zhongcheng-wenshang-technical-deployment-evidence-runbook.md | YES | 6555 | cbf967443817635e84a6d863c554a70eed41d4663af6017a1cf950275c8427eb |
| outputs | outputs/zhongcheng-wenshang-technical-deployment-runbook-gate.md | YES | 1527 | c94a525f2bb917ba7ee4d1527ea6fc0b5cee5bb1f7442334c4ba6a39ccf93675 |
| outputs | outputs/zhongcheng-wenshang-technical-go-live-handoff-pack.md | YES | 6605 | ca1901c2019b50a8e087e54af3edfa6a1b587de29de6b3e070bdd77e46b3862b |
| outputs | outputs/zhongcheng-wenshang-technical-go-live-handoff-gate.md | YES | 1435 | 2c4b64182d1446d3a32e96025a70808046ec88105aa4ecbbcf940e3ddd9f8ab8 |
| outputs | outputs/zhongcheng-wenshang-api-trial-compose-gate.md | YES | 2171 | 1d8329cedd1c8d5bd10de45f0d358c3fa7a72fb35ca6e35f1cbf3977615fcb26 |
| outputs | outputs/zhongcheng-wenshang-database-handoff-gate.md | YES | 2566 | e0ef2973eb84438e0c232bb959064b82381bd676a27d748d2e25521b6d2aec91 |
| outputs | outputs/zhongcheng-wenshang-api-contract-collection.json | YES | 12920 | 5af64ff63c71e2bd672ee892bd06ca5085fd194cfac6a0dc1796c066e627e7c4 |
| outputs | outputs/zhongcheng-wenshang-api-contract-collection-gate.md | YES | 983 | 8d4ca537f7aed0a41db3467fb764898dc16c6fc3cc823c0678d5caae8ba81819 |
| outputs | outputs/zhongcheng-wenshang-wechat-login-chain-gate.md | YES | 2039 | 1d217aa35efd9b4e8b78cfad30e1d62446439c5b41f3e7d2439f01ebc234a96f |
| outputs | outputs/zhongcheng-wenshang-api-observability-handoff-gate.md | YES | 1926 | ab7eaf310e4d389050f5fe17fa2d0981ced8fa985b8aef7f85872a82fa8f27be |
| outputs | outputs/zhongcheng-wenshang-http-security-headers-gate.md | YES | 1769 | e2afd78626c98bdb81cd48d318129be71e82ae2bdeb3aa6a78ba02017550fe27 |
| outputs | outputs/zhongcheng-wenshang-trial-config-handoff-gate.md | YES | 2820 | a1b0ae34014b292738834bbc0909077224e5f774142cbcba781ad98f9be2aea9 |
| outputs | outputs/zhongcheng-wenshang-trial-env-file-gate.md | YES | 2681 | 36f741b81995a6358003dbe67587a5bcdd8219392649da8e2acee82fb61f8137 |
| outputs | outputs/zhongcheng-wenshang-backup-restore-drill-gate.md | YES | 1935 | b438828f8edcca3a8604c723d65e3338feff912db373dabe4148093a699dfc00 |
| outputs | outputs/zhongcheng-wenshang-miniapp-api-contract-alignment-gate.md | YES | 1053 | 76cf5bae7933f6409075f90574864f7353dfad47e1421d9de999cd1143ce1d4d |
| outputs | outputs/zhongcheng-wenshang-mock-fallback-boundary-gate.md | YES | 1144 | 495baacb4c844f6d6a49f0f3e096becc5758c260edb7c7836c7835d95b1d917f |
| outputs | outputs/zhongcheng-wenshang-dev-login-boundary-gate.md | YES | 1062 | cec867d1a6a074ac34fcc69438d593c13e224f34fa422b7e502c2d4c0d406b61 |
| outputs | outputs/zhongcheng-wenshang-legal-privacy-signoff-template.md | YES | 2193 | 1f8755e5c43eef21d032aa28874a9b8ca48d41bc1d5b6de2f8e6eb6012b2cf53 |
| outputs | outputs/zhongcheng-wenshang-legal-privacy-signoff-gate.md | YES | 2433 | 5c9a64a84f13ce70c15039001ec10dfcff1b4147d91a83c662ab0abdcb9ede9e |
| outputs | outputs/zhongcheng-wenshang-legal-privacy-wording-pack.md | YES | 9854 | 9737cdfbcf70f20330b1313f61d6fca8312754a17c8d17e16671b60f236d88c7 |
| outputs | outputs/zhongcheng-wenshang-legal-privacy-wording-pack-gate.md | YES | 1473 | a4727ac9ab0dd029b0af81fc7e0060672c2bb1705cbe9f939c3d719f788fbd90 |
| outputs | outputs/zhongcheng-wenshang-operations-first-event-evidence-template.md | YES | 1895 | bb54506626175e1fcf38549e29c21ac020ed57a8ff6e0986c2b74deff4173e76 |
| outputs | outputs/zhongcheng-wenshang-operations-first-event-gate.md | YES | 2337 | 0799fa66e94807e3d9ec66e7456fa924aef88b3e9bc4424744ee7b186fd61ef5 |
| outputs | outputs/zhongcheng-wenshang-operations-first-event-evidence-runbook.md | YES | 7920 | c5601b28ec8ad74b8ec34fd762eec768935e783ab98102d5b259324c033adb0a |
| outputs | outputs/zhongcheng-wenshang-operations-first-event-runbook-gate.md | YES | 1487 | b866b51cf84a25a931869e48e1e18bd088688cc0a7f579b90abc7f2e05fe7924 |
| outputs | outputs/zhongcheng-wenshang-operations-rehearsal-gate.md | YES | 2007 | 31134d147cb4c9c0460309354341ad3181b721868022f4dc55fc53c01dca1800 |
| outputs | outputs/zhongcheng-wenshang-compliance-copy-gate.md | YES | 1897 | 9343bfc4b5fd42b03f214ebffd626ebe7d574ad88ca752a0011e290e1ca9cb4f |
| outputs | outputs/zhongcheng-wenshang-external-blocker-dependency-map-gate.md | YES | 7962 | 49b1197de537efd75900e86bcf449198c9c1e354caf95b8e2db480d9db273385 |
| outputs | outputs/zhongcheng-wenshang-first-event-sop-pack.md | YES | 7383 | f19774a8a4498824b317a11918798a1980a47d5186586fa951840a40f3860790 |
| outputs | outputs/zhongcheng-wenshang-first-event-sop-pack-gate.md | YES | 1535 | 963c931e5517b7a75fa2f05f921b8cb2b4b6d0aa679646dd702c2cabe7013a2f |
| outputs | outputs/zhongcheng-wenshang-repository-secret-redaction-gate.md | YES | 2457 | da40159140c911217171359f1dfb598daa43703b5efaba22abfd071b7b10528b |
| outputs | outputs/zhongcheng-wenshang-pilot-metrics-evidence-template.md | YES | 4423 | 8085295ea8bef6d50df85f1093f476cb4692536fde13642d041c32da2c224f81 |
| outputs | outputs/zhongcheng-wenshang-pilot-metrics-evidence-gate.md | YES | 2746 | 862284ed5e2a8570e460b2af03a96efae43b9ca507831577c3c5a0688e502ef9 |
| outputs | outputs/zhongcheng-wenshang-pilot-metrics-evidence-runbook.md | YES | 8878 | f523a81b75bb39f04668b0beee11826f2acc56e9a70fbc99b0393926ce7c8438 |
| outputs | outputs/zhongcheng-wenshang-pilot-metrics-runbook-gate.md | YES | 1616 | 05467b296f990f27f228417457753408cb162966274f8e8be62052de65e22117 |
| outputs | outputs/zhongcheng-wenshang-data-protection-runbook-gate.md | YES | 1443 | 0562bffad7b1e0e4bc144245dbf68e0dd0ce3def9f0337770936783c1b50db39 |
| outputs | outputs/zhongcheng-wenshang-wechat-platform-runbook-gate.md | YES | 1373 | 8f6c32d887b59aeddb8648ba07fd2dfd8336027e2055ef11ced196d1b24aa30b |
| outputs | outputs/zhongcheng-wenshang-release-review-packet-index.md | YES | 28518 | 923d375f8917ba7071db55310806b8945503cafd68219e84be083cd0c2e5ef1b |
| outputs | outputs/zhongcheng-wenshang-release-review-packet-gate.md | YES | 1985 | 7457401e9662e0a02e6d5563b399359e51b06de07abe576a51466e577967e693 |
| outputs | outputs/zhongcheng-wenshang-source-control-readiness-gate.md | YES | 5006 | 4508ceafbeca6f86d9e4a88c431075971e03509dfe2f1b7fff6942ac13f04d29 |
| outputs | outputs/zhongcheng-wenshang-remote-repository-evidence-template.md | YES | 2546 | 007ab153d051c43fbe0266ca9a5660b3328ff059c65098934bf6268c6bea6cf5 |
| outputs | outputs/zhongcheng-wenshang-remote-repository-evidence-gate.md | YES | 2536 | 33a3124c7e928c48aa9b89f2f54cb25e479785712293d8fb94a891b06bd16150 |
| outputs | outputs/zhongcheng-wenshang-remote-repository-handoff-runbook.md | YES | 6174 | 85c569768f6c3788c3c8ea182c14c871c36cd67a4a74f499e6d93dd223d1f67d |
| outputs | outputs/zhongcheng-wenshang-remote-repository-handoff-runbook-gate.md | YES | 1438 | 9173268686e797828dae3bc5f5c87143f8e2402ab841952c707826f8e77d4075 |
| outputs | outputs/zhongcheng-wenshang-wechat-platform-evidence-template.md | YES | 3378 | 9b8bee377a9f625d715d27abcbf5c924862b371bcce4f8d2c218154eb445b11c |
| outputs | outputs/zhongcheng-wenshang-wechat-platform-evidence-gate.md | YES | 2637 | a5c7e47d95143d0e85ee41c3e7c4e67acf69501026780de29ee6bbb5e31c3691 |
| outputs | outputs/zhongcheng-wenshang-data-protection-evidence-template.md | YES | 3488 | e28d9d36237e471d761a2aa82e4947c25fc944540fd4b1249daf2d8f49f0ea26 |
| outputs | outputs/zhongcheng-wenshang-data-protection-evidence-gate.md | YES | 2808 | b6c13f6f70d6297331a7fad2ab5a22f49b9b800f1827024b1a323fa1f17c0a72 |
| outputs | outputs/zhongcheng-wenshang-ci-readiness-gate.md | YES | 2019 | 57f03b9f541a404b3934b6546ba2021d2e0bdf4be142cc0a60126d55a8749c68 |
| outputs | outputs/zhongcheng-wenshang-release-provenance-report.md | YES | 8391 | 6bb891fdb90d5cb51076b35fd785c48ca16ae7d51d0bc2ee7948021f1b50575b |
| outputs | outputs/zhongcheng-wenshang-evidence-intake-checklist.md | YES | 12491 | 97fb1d614d5a8efa7248b774fb6277f720e8d6af0d2fa8b7858a077e2645768d |
| outputs | outputs/zhongcheng-wenshang-evidence-intake-status-report.md | YES | 22269 | ab7b5fa1be2fdd606809f44930b3099946673e7ec40f286e3dda0d0f0871d3d1 |
| outputs | outputs/zhongcheng-wenshang-accepted-evidence-template-pack.md | YES | 6393 | 3b14e7fd4579a89b47e01b9845c291ebb84abd3dc3ac5702e0a7cddfcc548298 |
| outputs | outputs/zhongcheng-wenshang-accepted-evidence-template-pack-gate.md | YES | 2636 | 85d3d883686a859700029214162be518081260a702983db7a8d522b88e4a3da1 |
| outputs | outputs/zhongcheng-wenshang-first-pilot-resource-request.md | YES | 8305 | a34649eccc8f4833e332153e46d53b1c4e8fde14ea21aa5a3247fd36cc32c1f9 |
| outputs | outputs/zhongcheng-wenshang-first-pilot-resource-request-gate.md | YES | 1520 | a0ac94ee6b1d23373379cfc85f203e8aea71327f845034d4ecfa1f1bb3d01845 |
| outputs | outputs/zhongcheng-wenshang-owner-evidence-workbench.md | YES | 10470 | 96d24f4486f6b622105ff19993b641ee61198470b2128c66081d2d0144a36b92 |
| outputs | outputs/zhongcheng-wenshang-owner-evidence-workbench-gate.md | YES | 1676 | 1f3b2d0fe05dc351b9327e563848a0c990c218f85898e01f6deebefa7f7996a2 |
| outputs | outputs/zhongcheng-wenshang-fake-evidence-sample-pack.md | YES | 1515 | ded0bb3ff4ac0c74d52e4c616e817dc5183db89833a4e976441da983d11bf397 |

## Boundary

- This is a handoff integrity control, not a production readiness claim.
- Any changed artifact after this report must be regenerated before handoff.
- Volatile rollup reports, including the unified gate, dashboard, and final readiness gate, are intentionally excluded because they are regenerated during the same command chain.
- Source control readiness, release provenance, WeChat evidence, backend smoke, and legal/privacy sign-off remain separate gates.
- The external blocker dependency map only proves blocker ownership and evidence routing; it does not clear any external blocker.
- The repository secret redaction guard only proves static handoff hygiene for the current repository artifact; it does not prove real infrastructure readiness.
- The pilot metrics evidence gate only proves measurement evidence is structured and reviewed; it does not approve PMF or production readiness by itself.
- The pilot metrics runbook gate only proves a metrics evidence procedure exists; it does not prove PMF, pilot success, paid-course validation, or production readiness.
- The data protection runbook gate only proves a rehearsal procedure exists; it does not prove real backup, restore, monitoring, retention, or incident evidence.
- The WeChat platform runbook gate only proves a submission procedure exists; it does not prove real WeChat AppID, domain, privacy guide, upload, or platform evidence.
- The legal/privacy wording pack gate only proves review-preparation wording exists; it does not prove legal/privacy sign-off.
- The remote repository handoff runbook gate only proves a source-control handoff procedure exists; it does not prove a remote repository, branch protection, access, or CI run URL.
- The first pilot resource request gate only proves an owner-facing external resource checklist exists; it does not prove any external evidence has been supplied.
- The owner evidence workbench gate only proves a review-meeting board exists; it does not fill evidence, approve legal documents, deploy infrastructure, or authorize a real external pilot.
- The API contract collection gate only proves implemented route documentation is machine-checkable; it does not prove deployment or pilot readiness.
- The WeChat login chain gate only proves local backend structure and auth-response leak controls; it does not prove a real AppID, WeChat platform setup, deployed HTTPS backend, or phone login evidence.
- The API observability handoff gate only proves local requestId and structured-log handoff controls; it does not prove cloud monitoring, alerts, log retention, or incident response evidence.
- The HTTP security headers gate only proves local no-store, nosniff, and no-referrer header controls; it does not prove HTTPS, platform approval, legal/privacy approval, or production security review.
- The trial config handoff gate only proves the repository contains a reviewable configuration checklist and verifier; it does not prove real secrets, deployment, smoke evidence, or platform approval.
- The trial env file gate only proves a template or supplied candidate env file has the expected shape; it does not prove deployment, secret approval, remote smoke, or platform approval.
- The release review packet gate only proves the owner-facing review index covers required gates, commands, roles, and claim boundaries; it does not prove real external evidence.
- The backup restore drill gate only proves a technical rehearsal pack exists; it does not prove real backup, restore, RTO/RPO, or data-protection evidence.
- The API trial compose gate only proves a reviewable deployment-shape example exists; it does not prove deployment, PostgreSQL, HTTPS, smoke, or real owner-data readiness.
- The miniapp API contract alignment gate only proves native miniapp wrappers align with the implemented API contract; it does not prove WeChat login, deployment, or pilot readiness.
- The mock fallback boundary gate only proves development mock fallback fails closed outside allowed environments; it does not prove real backend availability.
- The dev login boundary gate only proves development login fails closed outside allowed environments; it does not prove real WeChat login readiness.

