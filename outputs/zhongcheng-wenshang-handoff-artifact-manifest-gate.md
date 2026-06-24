# Zhongcheng Wenshang Handoff Artifact Manifest Gate

Generated at: 2026-06-24T08:18:34.617Z

Conclusion: HANDOFF_MANIFEST_READY

This gate proves that the named handoff artifacts exist and records SHA-256 checksums for them. It does not prove that the product is pilot-ready, deployed, legally approved, or connected to real WeChat infrastructure.

## Summary

- Artifact count: 180
- Missing count: 0
- Manifest JSON: outputs/zhongcheng-wenshang-handoff-artifact-manifest.json

## Artifacts

| Group | Path | Exists | Bytes | SHA-256 |
|---|---|---|---:|---|
| root | AGENTS.md | YES | 3833 | 71c07e4fdca5f8865580a329079e7b572c2e66c564bdbe0d863bee995a10b875 |
| root | scripts/verify.ps1 | YES | 6488 | 3b4a4d04e2c204c2256eaa0e39fb799e8817e7adb0a33e35c306eb8cf82dd73d |
| root | .github/workflows/trial-readiness.yml | YES | 4249 | 53826b5614c6f5bb162b452f79d8a335bf0cc55b4d179f0c2993bd12f7b9fea6 |
| api | work/zhongcheng-wenshang-api/package.json | YES | 3519 | 61e883d6926af98ee4536f037205623a97619d088316fbd684d496ee34edb8a2 |
| api | work/zhongcheng-wenshang-api/src/server.mjs | YES | 1515 | 1db5afba354ca93edfee2d2992d900567e2a77384a1a6ba9a55e7c3503953107 |
| api | work/zhongcheng-wenshang-api/src/services/mvpService.mjs | YES | 17388 | f23fa1937952357152ca75ee1ca0949669c2689095a6145c6da4627c0aec4973 |
| api | work/zhongcheng-wenshang-api/src/data/postgresRepositories.mjs | YES | 33059 | a0c4b531e7a51294ff0b90b66c8a409cb1bb6a3bfa8ae48088a21d457c000687 |
| api | work/zhongcheng-wenshang-api/tests/api.test.mjs | YES | 28214 | a5f429adf26b546c978697c18211272993dde549097b44e5523530206fb4d8ae |
| api | work/zhongcheng-wenshang-api/Dockerfile | YES | 670 | f3a2eab028298a6def49e2183a3c58d27076d13802e611ae41f757ddfac33612 |
| api | work/zhongcheng-wenshang-api/compose.trial.example.yml | YES | 1966 | 55789217215b12f23ab81216d1540a05337a9a7ad8a4ea9c6199c2a5655f65e2 |
| api | work/zhongcheng-wenshang-api/.env.trial.example | YES | 1211 | 44008861aabe759a9b3f72568df147ae57569beef53de30ee61af11e23a1b993 |
| api | work/zhongcheng-wenshang-api/docs/trial-deployment-handoff.md | YES | 11102 | dfe4083dc1c3b193e8b4346a225568fe00504fec79763478a88136b7089720b8 |
| api | work/zhongcheng-wenshang-api/docs/trial-config-handoff.md | YES | 5481 | f4dc788afaff4c43667dd82db5789fadfdb93e2eee07332479013130831286f9 |
| api | work/zhongcheng-wenshang-api/docs/backup-restore-drill.md | YES | 4513 | 81a1174566d88e63daf4ac42e203a34eb3082e87840ac6ebc6c9ef543ea05c1e |
| api | work/zhongcheng-wenshang-api/docs/migration-rollback-runbook.md | YES | 7666 | 71b9fe8f6b1b90ffe453305eefd9895847b179c17c602941d6df310f94ede632 |
| api | work/zhongcheng-wenshang-api/docs/container-deployment.md | YES | 3717 | c015b890239a7df3505bbd8da205b4e74c5caeb153f2e000b32d7b446ae2542f |
| api | work/zhongcheng-wenshang-api/docs/data-protection-trial-runbook.md | YES | 8410 | 412794b4c4c3bf0c39c8bbf1ca7674d4e00a11e5e4c29d8e624d6f5cbdd6f83c |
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
| api | work/zhongcheng-wenshang-api/scripts/verify-backup-restore-evidence-pack.mjs | YES | 6920 | 8f83d938a1281048c6bb83523d6fa5445a9e4302f9d91ba43700b9904ec74b58 |
| api | work/zhongcheng-wenshang-api/scripts/verify-migration-rollback-runbook.mjs | YES | 5705 | abec32200d21ffc737614e12bb69f95cb6aadf26834b9d1106dd4b756cfb675a |
| api | work/zhongcheng-wenshang-api/scripts/verify-trial-compose.mjs | YES | 5509 | f9a7d045e9f433c971b4789815e7d248269e7134cf361e5049666c71bcc178bf |
| miniapp | work/zhongcheng-wenshang-miniapp/app.json | YES | 996 | ce06a460104df9b85a8bda3beb52c5d364515809c02f337ab9ce2df42cdd7743 |
| miniapp | work/zhongcheng-wenshang-miniapp/project.config.json | YES | 549 | d19006231cf3e0b49133b16a2c2085ce85e3e66af06ec40f6d3e2f4a329caaa2 |
| miniapp | work/zhongcheng-wenshang-miniapp/config/env.js | YES | 580 | 65f98eab0b7d87a150feca248f8564329205645365bbd4b36a3ce099826f54c1 |
| miniapp | work/zhongcheng-wenshang-miniapp/services/data/mvp-data-source.js | YES | 10143 | c665ae96bb11798238ea0acbf380f40c3748940f16df64e10ef93d382c8f9e15 |
| miniapp | work/zhongcheng-wenshang-miniapp/services/api/client.js | YES | 1023 | fbe16a8162ec4bcb9fcc30ff57fe1b7af0f57e5a85952e0e1ec5a28290fe99ca |
| miniapp | work/zhongcheng-wenshang-miniapp/services/api/contracts.js | YES | 3894 | b791a0baac815d4726bd03c3138022a355361a03a5fc564ea56f8fdd9e9d43e7 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/api-flow-check.mjs | YES | 13869 | 08886ec0c80c6d888772b6b2d767dc84cb8b279e13a10c3e3efde9bcc28b6821 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-miniapp-api-flow-gate.mjs | YES | 5904 | 7173ae11fe472f177be86cdedef553f2de9c010a2074cc74a475628ae68936d0 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-miniapp-api-contract-alignment.mjs | YES | 6680 | c20fce87d20c0affdbed0786e46ce189059bf16080cd995a0cf3125bbc7a62e0 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-mock-fallback-boundary.mjs | YES | 3730 | f6db50e479a80460c5e39d7120337c6c71e03d0ac7182492038a6e5c164b1b21 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-dev-login-boundary.mjs | YES | 3620 | 348cbca751473c9b110ca65f10bde549fd504d3405a0183bf858cab2bcbab253 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-operations-rehearsal.mjs | YES | 5075 | 71b58d837432a773dfed9aacfa30096a403ddf3dd8bd3b65629cfa1a7f6ad7a5 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-compliance-copy-guard.mjs | YES | 5732 | 85fcaeae4a7136bee9629227d55d9300fa2b94aade12e13f152defb7fb815f56 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-external-blocker-dependency-map.mjs | YES | 12882 | 8cc205e1571d04ad139e8be05ca448418da729a6fc7e639d565dda33b3800f49 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-first-event-sop-pack.mjs | YES | 3468 | 6962d6af170aa44a5e4ba8ec61ca1cb5ebd3f5e15a90324e7aa0978131612f3f |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-operations-first-event-runbook.mjs | YES | 6040 | 1846363c499fb3740f291b6e1c190b389dc9871c7083a146f98f9136c7f54fb0 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-operations-evidence-sequence.mjs | YES | 9696 | 9d533cf3817168eda14798a2bc2e93bc402c7ea75292bc7c0f6dafbb12dc1585 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-repository-secret-redaction-guard.mjs | YES | 8929 | 70ed26ea5cb56de612664811e1ffe59d14c4069ed274f2b121f650c2a4623e96 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-pilot-metrics-evidence.mjs | YES | 13381 | 5cf3c0db862a71a18ac7dbd38f6bbb9eafdad4655bcf339fc3eb46f2a7987e32 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-pilot-metrics-runbook.mjs | YES | 6490 | 179d369318ebb528435e9d367ed135facc4b54f4a9202b10b476de854a64688f |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-data-protection-runbook.mjs | YES | 5134 | 7dd3af92e5d7c7618a01cb184dfd9f6fefb52285b1623e7547762699a521f413 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-wechat-platform-runbook.mjs | YES | 5393 | e15bab18b32a3301daf22dd58ad719e5a6c57834d89036a3013f620d6a48a448 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-wechat-screenshot-manifest.mjs | YES | 5430 | 0e17ee3d4543a9133524086bb4d67c12cfd021284f2c94148a8f284e36c56d15 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-legal-privacy-wording-pack.mjs | YES | 5561 | 61519eb451dcc762257f923dc7dc488a79828cac22ed2768733ea8a9a9431224 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-legal-privacy-sequence.mjs | YES | 9427 | 54563ffca472a5423b3733f90f5a2d3a971bfddc286caec3927fdf990528f46a |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-remote-repository-handoff-runbook.mjs | YES | 5473 | 959f4cb6ff148924ac89e6330f1640df667d315c9343f1ab621517d5599d55ee |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-owner-decision-runbook.mjs | YES | 5936 | 13fb9d8c8f9929c4426bb8d0cdba8d95f749f82f957921463402303b99294627 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-business-decision-sequence.mjs | YES | 9044 | 7e08b07143fd227840f5201dbca21987e533c5b17d5fbd45dde83dcc529bf571 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-technical-deployment-runbook.mjs | YES | 5623 | b2dffb2fa15d9b80bbbea3cceec18a813e941c8846f88968998d269ebc128e0b |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-technical-evidence-sequence.mjs | YES | 10696 | 8191df35ab9614bea24733953042c6f51573e1f41129cccc384deb18e7569e03 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-accepted-evidence-template-pack.mjs | YES | 6295 | 7229860628f2ab5c175505d4640f60b4366717ba4bf81f953fb60fe30e92126d |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-first-pilot-resource-request.mjs | YES | 6506 | c5c03ecbc38c01f8e5957ca6bd5d30dc538f97c6ce3de8bca71408de9371208d |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-owner-evidence-workbench.mjs | YES | 7455 | 0dbacf3b871c5de22a9298b9440abf75ae75a3a689602c2f0cea6be18adc4681 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-owner-evidence-task-board.mjs | YES | 12547 | c30aa3ff5040d626068cc7e212d005cf54a13934f9fc55dcf3a6092bb1074acb |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-owner-evidence-packet-map.mjs | YES | 14864 | 37ac5ffa819ed0f4e1db35008aa68a79aa083e0c3dbfade435fd86d9455c2228 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-evidence-intake-checklist.mjs | YES | 10262 | 0c1a7e6152876df03c7f8a43cfbf9ccc73e26bf0a4cab9cd5a4dec95e8c032f1 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-release-review-packet.mjs | YES | 8328 | c6f89d41bdd47828467fadb6e2241c082e86cb5239b8ec57b13e542d311d6218 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/run-trial-gates.mjs | YES | 24684 | 03b5bbe968f999dc9af8d49fc0399fde71886e3772c9ce57b390c00ac7607869 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/trial-readiness-audit.mjs | YES | 56524 | e1a4d5c5452783f95756bb361fda334394195605828f9323378e3c48be81b728 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-business-decision-evidence.mjs | YES | 8430 | c90035fe83d768ec17e8236cb1da79077306b3fc47dc80a02e2189c8844159ba |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-technical-deployment-evidence.mjs | YES | 9463 | b66c62906da0cf3e90c415557784c3f4c3c085e9ba71fa2c0f79f51f14d92956 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-ci-readiness.mjs | YES | 9623 | c57e9b8c74acaf0faef3072570d10c1a9a91a531fc5304b023b3c21c0965e988 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-source-control-readiness.mjs | YES | 6856 | d90f95a8ef84bcafe9d3b92f28fff845470f4b3463c2723da44c459f33129b14 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-remote-repository-evidence.mjs | YES | 9453 | d3585eba755760743b1ac86301507755f3afd6e51cc9741e45c6d4e00100b8f2 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-wechat-platform-evidence.mjs | YES | 10238 | b90d041f9584e0d34d5855961d2afd314297301e5a11645c544373d3e2cc704f |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-data-protection-evidence.mjs | YES | 10711 | db9dd4d8533966aa893fb509cf03415ab8300003b9f7aae5fc1f93de4431d5dd |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-legal-privacy-signoff.mjs | YES | 11938 | 643df81e7fb6066be68967537e38e5cc47690bad26b9c8e27bda2744ead6efbb |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-operations-first-event.mjs | YES | 9962 | 74371fa5a7931b74a4e422efb2ce028b881220b3ea21b70bee8ccc6cba66f967 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/handoff-artifact-manifest.mjs | YES | 23778 | c55d68c0aef6da0ff06d8910d4252ad71c5f7f95f9ef400d1829c26c680c4b94 |
| miniapp | work/zhongcheng-wenshang-miniapp/docs/trial-environment-config.md | YES | 2902 | 246bfda249dca7256db42622c04e0d1a1267685c191b7e53970d3b2951b4a9b7 |
| miniapp | work/zhongcheng-wenshang-miniapp/docs/wechat-devtools-trial-runbook.md | YES | 11070 | 6b6c512855d53a12ddc8033212b90428253a97bc513753efc152fe0940246105 |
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
| outputs | outputs/zhongcheng-wenshang-business-decision-gate.md | YES | 2424 | 0982d0cb38a4c79e2923c7aeac49bd8f27652c723542f1d9ae49beb6f985619f |
| outputs | outputs/zhongcheng-wenshang-owner-decision-evidence-runbook.md | YES | 7484 | b8556b1dd664f8ac95ee53b37bbc4360cc28e13f588912edea6e964b31662650 |
| outputs | outputs/zhongcheng-wenshang-owner-decision-runbook-gate.md | YES | 1434 | 4ce6453173c219095860731516a8fd175a465f4fe329b5198304fb450fbc8726 |
| outputs | outputs/zhongcheng-wenshang-business-decision-sequence.md | YES | 3911 | 2623dc9bc807e328505e2c5b29987c4534c441f60d8754d1e20d5d4097c473ab |
| outputs | outputs/zhongcheng-wenshang-business-decision-sequence-gate.md | YES | 1384 | 8bc6268f0b064406fa88fb9430abe51c5241cd84bcfd3b6ae6fb9d51927eb6bd |
| outputs | outputs/zhongcheng-wenshang-technical-deployment-evidence-template.md | YES | 2547 | 3d21c2632ffcb31e6ce5460aa1a050f4d3e73ccf8a0abe0a93aaba4502a9eede |
| outputs | outputs/zhongcheng-wenshang-technical-deployment-evidence-gate.md | YES | 2537 | 3f66cb3ed074636847d7eecdb823cbbb7b5708f8e6c9e4218b8fe62f3df282cb |
| outputs | outputs/zhongcheng-wenshang-technical-deployment-evidence-runbook.md | YES | 6555 | cbf967443817635e84a6d863c554a70eed41d4663af6017a1cf950275c8427eb |
| outputs | outputs/zhongcheng-wenshang-technical-deployment-runbook-gate.md | YES | 1527 | bfb12722254484dcdef669f03ae2964c2eb794bc7d753ec86900a10951b0a479 |
| outputs | outputs/zhongcheng-wenshang-technical-evidence-sequence.md | YES | 9113 | 38ff2493e31703304b9143b7ad9476f513792f14d68c37aa5037157339ec89e1 |
| outputs | outputs/zhongcheng-wenshang-technical-evidence-sequence-gate.md | YES | 1472 | 8c9359b575421ab8999b24dedd6d7fdacfd808a019feffd3c4da741ac24667b1 |
| outputs | outputs/zhongcheng-wenshang-technical-go-live-handoff-pack.md | YES | 8130 | 530c413cd524f59739ea7cefe42d57ecd9594fa1ce7d29b1a5eb0ebf556feed7 |
| outputs | outputs/zhongcheng-wenshang-technical-go-live-handoff-gate.md | YES | 1625 | e3781fb44ac68608f29ce49d6087cc7cdd92fe0fe2381c273de6eee65cae89b3 |
| outputs | outputs/zhongcheng-wenshang-api-trial-compose-gate.md | YES | 2171 | 00e20472dcf9d42e7894611e9987fd8ed64839e73be9645d43a0fdebec5f40b7 |
| outputs | outputs/zhongcheng-wenshang-database-handoff-gate.md | YES | 2566 | 60c61b4de7fa0f584d4cae5c48199122662a4063bc3ff6a1cdee915addc73d96 |
| outputs | outputs/zhongcheng-wenshang-api-contract-collection.json | YES | 12920 | 5af64ff63c71e2bd672ee892bd06ca5085fd194cfac6a0dc1796c066e627e7c4 |
| outputs | outputs/zhongcheng-wenshang-api-contract-collection-gate.md | YES | 983 | 4476502222c6b868c9898968a85da0ac3e6145fe823d6d8847df893759d26bcf |
| outputs | outputs/zhongcheng-wenshang-wechat-login-chain-gate.md | YES | 2039 | bba721789a2f992070515d5be8af825b819c9358cd8908d0e2af06ea42045535 |
| outputs | outputs/zhongcheng-wenshang-api-observability-handoff-gate.md | YES | 1926 | 9ee0694632412dfa0999b1679804a6cdc81936f1f12bb40fbfbc0d979f342054 |
| outputs | outputs/zhongcheng-wenshang-http-security-headers-gate.md | YES | 1769 | 60d5201e10e367ac44cc27670f93e2d65cf3acc0b2151a4d9f452ecce55406ac |
| outputs | outputs/zhongcheng-wenshang-trial-config-handoff-gate.md | YES | 2820 | bc278089253cf3948dfaa4c9f502d23fe4eaf13a873d101a09bf37268a804859 |
| outputs | outputs/zhongcheng-wenshang-trial-env-file-gate.md | YES | 2681 | 77bc69a9f551752edeafe8ee7e08c11313289d6b7d172fc7d4129c8f7c29b4b1 |
| outputs | outputs/zhongcheng-wenshang-backup-restore-drill-gate.md | YES | 1935 | 5748fec68f963553f99febaac3a494d3b42ab9306bface16abd62b07a3d242bb |
| outputs | outputs/zhongcheng-wenshang-backup-restore-evidence-pack-gate.md | YES | 2337 | 8c84f5d6c5c374931ce366c644eb54bc05ea811e06fa814bbbc6e8a80bc81ac3 |
| outputs | outputs/zhongcheng-wenshang-migration-rollback-runbook-gate.md | YES | 1900 | 6369a58f43467231fb0bf72b06aaffb84ee5faa90a415311190e51d76eff06a1 |
| outputs | outputs/zhongcheng-wenshang-miniapp-api-contract-alignment-gate.md | YES | 1053 | e494f4d58fffbfc0445b47c423976a7e836074997d032f454869cd1a0e850d74 |
| outputs | outputs/zhongcheng-wenshang-miniapp-api-flow-gate.md | YES | 2368 | 1a271fd649a835ec3213c2c7dfdf14d208396cd58ae7aed271c0f826186b4deb |
| outputs | outputs/zhongcheng-wenshang-mock-fallback-boundary-gate.md | YES | 1144 | 64cd71cccaf24d0dcad3030b6cb7a78864e5b2feb5207ba721075f635ca93dd3 |
| outputs | outputs/zhongcheng-wenshang-dev-login-boundary-gate.md | YES | 1062 | bc75c66f8e2be302729fd076451623066ded6918e5c3ad05c32ec8eb457a878b |
| outputs | outputs/zhongcheng-wenshang-legal-privacy-signoff-template.md | YES | 3532 | a2cc7ca6745db64741d03ec76e39ff9d5780a550c0c2936581c18230c92d968c |
| outputs | outputs/zhongcheng-wenshang-legal-privacy-signoff-gate.md | YES | 3188 | 71190b60e41a5015f77cbe72c5ad733e28f28e524cf8284cd00227b4f4c139ff |
| outputs | outputs/zhongcheng-wenshang-legal-privacy-wording-pack.md | YES | 9854 | 9737cdfbcf70f20330b1313f61d6fca8312754a17c8d17e16671b60f236d88c7 |
| outputs | outputs/zhongcheng-wenshang-legal-privacy-wording-pack-gate.md | YES | 1473 | a5a437c0b59bb5a74887b5e588a0adf209eda8fccc5e228a7693c441a94a911f |
| outputs | outputs/zhongcheng-wenshang-legal-privacy-sequence.md | YES | 4746 | 126d96920eae3c846532472825e4fe2c46922549f291de3427f72854f5ac65b0 |
| outputs | outputs/zhongcheng-wenshang-legal-privacy-sequence-gate.md | YES | 1436 | 588ba46fbbc496f50dd4449c1ffd1126d787cc7729438c259ca1c7dda1abe32e |
| outputs | outputs/zhongcheng-wenshang-operations-first-event-evidence-template.md | YES | 2324 | 96d91f1cc923b3e79dce0f7fcffb38dd60281331e8661777eefc56c5388a32da |
| outputs | outputs/zhongcheng-wenshang-operations-first-event-gate.md | YES | 2757 | 223287760fd7e2afa45d88b51ed6bbd6b1f398c356da950753402e32f57a0794 |
| outputs | outputs/zhongcheng-wenshang-operations-first-event-evidence-runbook.md | YES | 7920 | c5601b28ec8ad74b8ec34fd762eec768935e783ab98102d5b259324c033adb0a |
| outputs | outputs/zhongcheng-wenshang-operations-first-event-runbook-gate.md | YES | 1487 | 3f69ef6fda46cbe3f96df9e232bb04cb360f63f63d036e5481b7bf8a1ca5ade8 |
| outputs | outputs/zhongcheng-wenshang-operations-evidence-sequence.md | YES | 4703 | 895c0a3034a5b94ffc6f1faea0cd3c390d79b85e5c972830a68b32b659ed677f |
| outputs | outputs/zhongcheng-wenshang-operations-evidence-sequence-gate.md | YES | 1451 | 0036ddb194a808208dff3d2cbfca504e8c4345d146028bdd1a01bfa2710910b2 |
| outputs | outputs/zhongcheng-wenshang-operations-rehearsal-gate.md | YES | 2007 | 14ee0b839fb9fd3eebf76bea5cfed9184d1471616f1e83b6a952e8c8b0a17542 |
| outputs | outputs/zhongcheng-wenshang-compliance-copy-gate.md | YES | 1897 | 882dcd803d4cd842b2c1c67526657608801b9d5683ac7deb654b02ca7ae6d3fc |
| outputs | outputs/zhongcheng-wenshang-external-blocker-dependency-map-gate.md | YES | 7962 | cf35f3a949223c3384a05d308488668317efeb885e6b61654528ed9659c68850 |
| outputs | outputs/zhongcheng-wenshang-first-event-sop-pack.md | YES | 7383 | f19774a8a4498824b317a11918798a1980a47d5186586fa951840a40f3860790 |
| outputs | outputs/zhongcheng-wenshang-first-event-sop-pack-gate.md | YES | 1535 | 4254a2e536d3255e184b7e1a524b203736dbc31243bf2fc5810906c21c2ad080 |
| outputs | outputs/zhongcheng-wenshang-repository-secret-redaction-gate.md | YES | 2457 | fddea230be416467d11cc7c56e358c80210222193f78fb3942eeee05c778847a |
| outputs | outputs/zhongcheng-wenshang-pilot-metrics-evidence-template.md | YES | 5991 | 07f3ef56045e55be2a4c623bfa3f4389c09459f08f36ce28685013e892138721 |
| outputs | outputs/zhongcheng-wenshang-pilot-metrics-evidence-gate.md | YES | 3645 | d053c7c0303cb2f97c3bdbd2c576aef547c1456cb0158eb08f44cad7c185601b |
| outputs | outputs/zhongcheng-wenshang-pilot-metrics-evidence-runbook.md | YES | 8878 | f523a81b75bb39f04668b0beee11826f2acc56e9a70fbc99b0393926ce7c8438 |
| outputs | outputs/zhongcheng-wenshang-pilot-metrics-runbook-gate.md | YES | 1616 | d640ed2eac828a49ca068478033503dc0e7567bd7e822367e0627aa9b5b0a7ec |
| outputs | outputs/zhongcheng-wenshang-data-protection-runbook-gate.md | YES | 1443 | f8c998d14c05fbf0283aa7cc16097e534c4108f475fc46c8972d8b356900992a |
| outputs | outputs/zhongcheng-wenshang-wechat-platform-runbook-gate.md | YES | 1373 | 17ad65bdeb76ffb883200648d83141a57df01a31d060a714b1a151b554c95e23 |
| outputs | outputs/zhongcheng-wenshang-wechat-screenshot-manifest-gate.md | YES | 2108 | 5b519c2ad92a7c14d0d29f75c733dd0e31da08b277bde4c7c87b560253a7dad4 |
| outputs | outputs/zhongcheng-wenshang-release-review-packet-index.md | YES | 38353 | ee4abcaee46e413a84e516aab0c6abc1e422b21a7d45a1acf2a134af7b6ed969 |
| outputs | outputs/zhongcheng-wenshang-release-review-packet-gate.md | YES | 1985 | fb3db253601f2d74043b6e1b30c76d34224710bdb0d558ed3adbf6eb8a3a3c83 |
| outputs | outputs/zhongcheng-wenshang-source-control-readiness-gate.md | YES | 6209 | d14d38811e26da4c2f0db9a431a9229f01fc5a86a919976da9666cc06db8b76c |
| outputs | outputs/zhongcheng-wenshang-remote-repository-evidence-template.md | YES | 2546 | 007ab153d051c43fbe0266ca9a5660b3328ff059c65098934bf6268c6bea6cf5 |
| outputs | outputs/zhongcheng-wenshang-remote-repository-evidence-gate.md | YES | 2536 | 07239dead190d7a317b95f801bf9a05f33657cddf689a9de96d9941bc9a62c9d |
| outputs | outputs/zhongcheng-wenshang-remote-repository-handoff-runbook.md | YES | 6174 | 85c569768f6c3788c3c8ea182c14c871c36cd67a4a74f499e6d93dd223d1f67d |
| outputs | outputs/zhongcheng-wenshang-remote-repository-handoff-runbook-gate.md | YES | 1438 | 3db2bf70b7e31e80f3d1016cddba068ba298dbd7eb4528507b3916703f7045e2 |
| outputs | outputs/zhongcheng-wenshang-wechat-platform-evidence-template.md | YES | 3378 | 9b8bee377a9f625d715d27abcbf5c924862b371bcce4f8d2c218154eb445b11c |
| outputs | outputs/zhongcheng-wenshang-wechat-platform-evidence-gate.md | YES | 2637 | b1ac6fa056f9496e0c0b073cb9297d55b1bc9a148b54745b5ac3f86c4539cef6 |
| outputs | outputs/zhongcheng-wenshang-wechat-screenshot-manifest-template.md | YES | 4927 | 9cc6fe1d5519dc5042c3d8906e111dcd0ba0a6ec3eaf21f474e13914bc44dd31 |
| outputs | outputs/zhongcheng-wenshang-data-protection-evidence-template.md | YES | 3983 | 436faf7086538b9f8f9f20bf0f02a94b283ae133f0151b0b5c6cdf49b3796a9d |
| outputs | outputs/zhongcheng-wenshang-data-protection-evidence-gate.md | YES | 2808 | ea69508d37bb7a09e85d2d9b45e0fe7a5d26dc30fff2e44b9682d4e25aeedab5 |
| outputs | outputs/zhongcheng-wenshang-backup-restore-evidence-template.md | YES | 4898 | ca73ea137d1d2bced80814366316067c757d487121c9cf2c91b8762970b3fea4 |
| outputs | outputs/zhongcheng-wenshang-ci-readiness-gate.md | YES | 2422 | 3fc79765bdf0127892ea4a2fd592d3e0b5b462a9f0dc201b9d2d5fb2332a581d |
| outputs | outputs/zhongcheng-wenshang-release-provenance-report.md | YES | 13925 | a857b074ca91a249ac41ba6df58769b7c65c5c80dfcdfb69e870a98aa9362d30 |
| outputs | outputs/zhongcheng-wenshang-evidence-intake-checklist.md | YES | 12624 | c6c8de078c9f36a5f0ac859012692fa3ed6032f859063caf26e3199b3278015b |
| outputs | outputs/zhongcheng-wenshang-evidence-intake-checklist-gate.md | YES | 2107 | b9e37e74419a19c20dbed9076be9e461cf99b3e033d0f25c0e81fd10b30e9e0c |
| outputs | outputs/zhongcheng-wenshang-evidence-intake-status-report.md | YES | 22269 | c8caf5acf31de4a3b415874e4ea360d8970736350c0ca9585fcbcd67896e9163 |
| outputs | outputs/zhongcheng-wenshang-accepted-evidence-template-pack.md | YES | 6393 | 3b14e7fd4579a89b47e01b9845c291ebb84abd3dc3ac5702e0a7cddfcc548298 |
| outputs | outputs/zhongcheng-wenshang-accepted-evidence-template-pack-gate.md | YES | 2636 | f6bade077c48b309b139558ba31a2750537953878f261049daf6c6fe83476804 |
| outputs | outputs/zhongcheng-wenshang-first-pilot-resource-request.md | YES | 8305 | a34649eccc8f4833e332153e46d53b1c4e8fde14ea21aa5a3247fd36cc32c1f9 |
| outputs | outputs/zhongcheng-wenshang-first-pilot-resource-request-gate.md | YES | 1520 | 0caa7998397ba05f179630e983a5af7cdae0c5424216914aa820f2d9b55f09e0 |
| outputs | outputs/zhongcheng-wenshang-owner-evidence-workbench.md | YES | 10470 | 96d24f4486f6b622105ff19993b641ee61198470b2128c66081d2d0144a36b92 |
| outputs | outputs/zhongcheng-wenshang-owner-evidence-workbench-gate.md | YES | 1676 | 95720e2119e7300bc2c3537206443061116fa39e1d3f6b99ac689820e911263a |
| outputs | outputs/zhongcheng-wenshang-owner-evidence-task-board.md | YES | 15698 | 6bf745a0e72d64f3a701d91bb1cbef2170db29f0b09207c19c554c5d490d7c14 |
| outputs | outputs/zhongcheng-wenshang-owner-evidence-task-board.json | YES | 26742 | b2fc57916f8e85a4cc51d5b6e6d28be3b3140b89807a071969fe318b6d82e022 |
| outputs | outputs/zhongcheng-wenshang-owner-evidence-task-board-gate.md | YES | 1454 | 4bf3a720850ac38b86402dbe2ce01d415834c8a495051c33238488aba51f4511 |
| outputs | outputs/zhongcheng-wenshang-owner-evidence-packet-map.md | YES | 25006 | 79de853be43ebd2f285d82b7d0491482d39f51af29aea4928f25538ad81f5522 |
| outputs | outputs/zhongcheng-wenshang-owner-evidence-packet-map.json | YES | 47203 | 32313a412526b1a182422f0ea72856f063c08570d315ca56e125c6829c6064e6 |
| outputs | outputs/zhongcheng-wenshang-owner-evidence-packet-map-gate.md | YES | 1744 | a0d2417d6778587ac4807add2a9a9ef04645ea8aaa84286b4ffe33fb571f1e32 |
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
- The WeChat screenshot manifest gate only proves a screenshot evidence template exists; it does not prove screenshots were captured, redacted, reviewed, or accepted.
- The legal/privacy wording pack gate only proves review-preparation wording exists; it does not prove legal/privacy sign-off.
- The operations evidence sequence gate only proves the seven Operations tasks are ordered for collection; it does not prove any first-event operations evidence has been supplied or accepted.
- The remote repository handoff runbook gate only proves a source-control handoff procedure exists; it does not prove a remote repository, branch protection, access, or CI run URL.
- The first pilot resource request gate only proves an owner-facing external resource checklist exists; it does not prove any external evidence has been supplied.
- The owner evidence workbench gate only proves a review-meeting board exists; it does not fill evidence, approve legal documents, deploy infrastructure, or authorize a real external pilot.
- The owner evidence task board gate only proves the 49 external evidence tasks are trackable by owner, ID, priority, blocking gates, and rerun command; it does not prove any task evidence has been supplied or accepted.
- The owner evidence packet map gate only proves the 49 external evidence tasks are routed to packet files, verifier commands, target gates, reviewers, and redaction rules; it does not prove any task evidence has been supplied or accepted.
- The API contract collection gate only proves implemented route documentation is machine-checkable; it does not prove deployment or pilot readiness.
- The WeChat login chain gate only proves local backend structure and auth-response leak controls; it does not prove a real AppID, WeChat platform setup, deployed HTTPS backend, or phone login evidence.
- The API observability handoff gate only proves local requestId and structured-log handoff controls; it does not prove cloud monitoring, alerts, log retention, or incident response evidence.
- The HTTP security headers gate only proves local no-store, nosniff, and no-referrer header controls; it does not prove HTTPS, platform approval, legal/privacy approval, or production security review.
- The trial config handoff gate only proves the repository contains a reviewable configuration checklist and verifier; it does not prove real secrets, deployment, smoke evidence, or platform approval.
- The trial env file gate only proves a template or supplied candidate env file has the expected shape; it does not prove deployment, secret approval, remote smoke, or platform approval.
- The release review packet gate only proves the owner-facing review index covers required gates, commands, roles, and claim boundaries; it does not prove real external evidence.
- The legal/privacy sequence gate only proves the eight Legal And Compliance tasks are ordered for collection; it does not prove any legal/privacy evidence has been supplied or accepted.
- The business decision sequence gate only proves the five Business Owner tasks are ordered for collection; it does not prove any business decision evidence has been supplied or accepted.
- The technical evidence sequence gate only proves the 29 Technical owner tasks are ordered for collection; it does not prove any technical evidence has been supplied or accepted.
- The backup restore drill gate only proves a technical rehearsal pack exists; it does not prove real backup, restore, RTO/RPO, or data-protection evidence.
- The backup restore evidence pack gate only proves a structured evidence template exists; it does not prove a real restore drill, backup policy, RTO/RPO acceptance, or data-protection approval.
- The migration rollback runbook gate only proves a migration rollback procedure exists; it does not prove a real migration, restore, production database, or data-protection approval.
- The API trial compose gate only proves a reviewable deployment-shape example exists; it does not prove deployment, PostgreSQL, HTTPS, smoke, or real owner-data readiness.
- The miniapp API contract alignment gate only proves native miniapp wrappers align with the implemented API contract; it does not prove WeChat login, deployment, or pilot readiness.
- The mock fallback boundary gate only proves development mock fallback fails closed outside allowed environments; it does not prove real backend availability.
- The dev login boundary gate only proves development login fails closed outside allowed environments; it does not prove real WeChat login readiness.
- The evidence intake checklist gate only proves the 49-item evidence source table is structurally complete; it does not prove any listed evidence has been submitted or accepted.

