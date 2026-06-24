# Zhongcheng Wenshang Handoff Artifact Manifest Gate

Generated at: 2026-06-24T08:58:29.911Z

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
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-business-decision-evidence.mjs | YES | 12735 | cafa5524e6d42d4e1bb1265dcec6390400925b4cd9b9fa400418047f03f5c5f1 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-technical-deployment-evidence.mjs | YES | 14596 | 67e50bee2ef7ced49183c85363c02426bccbfb05f9a1469d08eceff9fa279564 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-ci-readiness.mjs | YES | 9623 | c57e9b8c74acaf0faef3072570d10c1a9a91a531fc5304b023b3c21c0965e988 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-source-control-readiness.mjs | YES | 6856 | d90f95a8ef84bcafe9d3b92f28fff845470f4b3463c2723da44c459f33129b14 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-remote-repository-evidence.mjs | YES | 14237 | 26ed081929bcecff3e47922f13b3210462d7e22001676294a61c9ac068247297 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-wechat-platform-evidence.mjs | YES | 15280 | dc863f0e75a1b954dbd5e2dac8af4c149e9abd126a625c746130d14e5807a044 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-data-protection-evidence.mjs | YES | 14578 | 0d07e4ca6424e1c8e1611a658a141997f0f3eaf8800f48a6a1008d2345ccb5ce |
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
| outputs | outputs/zhongcheng-wenshang-business-decision-evidence-template.md | YES | 3766 | 14daf725a9c6f37bdcb630c2f4ec214c28c51b5d21ad89575e7f9048cf2fd248 |
| outputs | outputs/zhongcheng-wenshang-business-decision-gate.md | YES | 3397 | f2a3435714996702df578ee19c5288c79f42b794db7516340b886aef7e6cd460 |
| outputs | outputs/zhongcheng-wenshang-owner-decision-evidence-runbook.md | YES | 7484 | b8556b1dd664f8ac95ee53b37bbc4360cc28e13f588912edea6e964b31662650 |
| outputs | outputs/zhongcheng-wenshang-owner-decision-runbook-gate.md | YES | 1434 | 9b8822ee3ee774ceaaab8a3a96ed5643c07885f66007cdef44d8384bc360c25f |
| outputs | outputs/zhongcheng-wenshang-business-decision-sequence.md | YES | 3911 | 2623dc9bc807e328505e2c5b29987c4534c441f60d8754d1e20d5d4097c473ab |
| outputs | outputs/zhongcheng-wenshang-business-decision-sequence-gate.md | YES | 1384 | 990a61c274c45bc313718850dc28739c051cc2492bc4c53c0ebbe315fbf69c34 |
| outputs | outputs/zhongcheng-wenshang-technical-deployment-evidence-template.md | YES | 5109 | a183cfe0562a6154d59cd944caa5979f41e55b134540ba8705c162ac332d1d0e |
| outputs | outputs/zhongcheng-wenshang-technical-deployment-evidence-gate.md | YES | 4101 | f1be96d992d3d98b26ad2469072896621f1234042a5f7d88dd012cc14cd3b398 |
| outputs | outputs/zhongcheng-wenshang-technical-deployment-evidence-runbook.md | YES | 6555 | cbf967443817635e84a6d863c554a70eed41d4663af6017a1cf950275c8427eb |
| outputs | outputs/zhongcheng-wenshang-technical-deployment-runbook-gate.md | YES | 1527 | c8db69ab054f93ae0633969146fa35a858fbb71deb8919d3aaf8361ec776b8b5 |
| outputs | outputs/zhongcheng-wenshang-technical-evidence-sequence.md | YES | 9113 | 38ff2493e31703304b9143b7ad9476f513792f14d68c37aa5037157339ec89e1 |
| outputs | outputs/zhongcheng-wenshang-technical-evidence-sequence-gate.md | YES | 1472 | 58eea615b119915af45ebdba3d6c0c66057a7f7130ccf63ad7be52917f97a55a |
| outputs | outputs/zhongcheng-wenshang-technical-go-live-handoff-pack.md | YES | 8130 | 530c413cd524f59739ea7cefe42d57ecd9594fa1ce7d29b1a5eb0ebf556feed7 |
| outputs | outputs/zhongcheng-wenshang-technical-go-live-handoff-gate.md | YES | 1625 | f12a6ce73f156f5c5759bd186710b4e6d08bfe2fb7ecd0da7fb07ac6963535d7 |
| outputs | outputs/zhongcheng-wenshang-api-trial-compose-gate.md | YES | 2171 | 9d16c7b1e408ad5197a94ed6ef8e73d414afda14d6a6c6a546f83ac8d8ba38a4 |
| outputs | outputs/zhongcheng-wenshang-database-handoff-gate.md | YES | 2566 | 3c3d729aaf3b3f0ad89e9e97d3738db3e9bd1d608f047073ed1bf28840b62e85 |
| outputs | outputs/zhongcheng-wenshang-api-contract-collection.json | YES | 12920 | 5af64ff63c71e2bd672ee892bd06ca5085fd194cfac6a0dc1796c066e627e7c4 |
| outputs | outputs/zhongcheng-wenshang-api-contract-collection-gate.md | YES | 983 | b1bf34fa362b50146504aa0815b06671f003db0fd4a77b433f97bec672b5cad5 |
| outputs | outputs/zhongcheng-wenshang-wechat-login-chain-gate.md | YES | 2039 | 7ce5ea2c5529d77a593fee4dc12a52afbf1ff0802f9b9c863ff6b899b70799ce |
| outputs | outputs/zhongcheng-wenshang-api-observability-handoff-gate.md | YES | 1926 | 864a16f2a58bcba37fca3325117092e8e57c1470cf3d80a7af5f1780025626f7 |
| outputs | outputs/zhongcheng-wenshang-http-security-headers-gate.md | YES | 1769 | b01c4e885ff6f1c59ea74b7d6814cacd100acaab417a5d0d5a41f97fdd6dedb8 |
| outputs | outputs/zhongcheng-wenshang-trial-config-handoff-gate.md | YES | 2820 | f2afe0adaa681656182e15a2ddf7ca7bc377b6fc6b7d8c05fd6efdb956939ae3 |
| outputs | outputs/zhongcheng-wenshang-trial-env-file-gate.md | YES | 2681 | 066229459698cef3e7341ad54d7b3cdd79ac970623a386f5fe4ed2d942500e04 |
| outputs | outputs/zhongcheng-wenshang-backup-restore-drill-gate.md | YES | 1935 | 1dd0456121a69d81494ccea7e9b25fe59a95955c5e834aa662d560203cebd500 |
| outputs | outputs/zhongcheng-wenshang-backup-restore-evidence-pack-gate.md | YES | 2337 | 33999c1785c9d76f0efb918f743afdb429af65951fb020bbeea9f54f13b5526c |
| outputs | outputs/zhongcheng-wenshang-migration-rollback-runbook-gate.md | YES | 1900 | ce1dbf9ca501cf1c463d538334fa6fc6aae44bf30d6f0babac1ee688dd2ef38c |
| outputs | outputs/zhongcheng-wenshang-miniapp-api-contract-alignment-gate.md | YES | 1053 | a56bfcb20df0978b8f3c8ece4963dcb2b5e4f61831d992f4bfc967ff795cb9cd |
| outputs | outputs/zhongcheng-wenshang-miniapp-api-flow-gate.md | YES | 2368 | 09225ea72292f164b4364e21b0d0ca13042f0879458fc58efcabc0a886402e49 |
| outputs | outputs/zhongcheng-wenshang-mock-fallback-boundary-gate.md | YES | 1144 | 8ee05fcae4a58bb7a3f9ea09e058de18ece721a64d9886a27edf97f2a3d9358d |
| outputs | outputs/zhongcheng-wenshang-dev-login-boundary-gate.md | YES | 1062 | 7400e74d8e877e3f0e935f613a0a81a83b8cc12b9c9796cf0de468e1e2defe65 |
| outputs | outputs/zhongcheng-wenshang-legal-privacy-signoff-template.md | YES | 3532 | a2cc7ca6745db64741d03ec76e39ff9d5780a550c0c2936581c18230c92d968c |
| outputs | outputs/zhongcheng-wenshang-legal-privacy-signoff-gate.md | YES | 3188 | 46e6a261dc3888f7096511c3dc3b6398e065ca1f7b4155f8394682898687258e |
| outputs | outputs/zhongcheng-wenshang-legal-privacy-wording-pack.md | YES | 9854 | 9737cdfbcf70f20330b1313f61d6fca8312754a17c8d17e16671b60f236d88c7 |
| outputs | outputs/zhongcheng-wenshang-legal-privacy-wording-pack-gate.md | YES | 1473 | 4c3c8eea28100e6f0cc10b90442f05b761e50edd056213150a9f3084610eb053 |
| outputs | outputs/zhongcheng-wenshang-legal-privacy-sequence.md | YES | 4746 | 126d96920eae3c846532472825e4fe2c46922549f291de3427f72854f5ac65b0 |
| outputs | outputs/zhongcheng-wenshang-legal-privacy-sequence-gate.md | YES | 1436 | f85ee375e4c808d5f23048f8018ae1120b2ca94f2400f7c4a4c1620862c7ee05 |
| outputs | outputs/zhongcheng-wenshang-operations-first-event-evidence-template.md | YES | 2324 | 96d91f1cc923b3e79dce0f7fcffb38dd60281331e8661777eefc56c5388a32da |
| outputs | outputs/zhongcheng-wenshang-operations-first-event-gate.md | YES | 2757 | d6d999406f3737b6e13b9f3cb457417d10886fcdb3def22da02ae966f9a6c9b6 |
| outputs | outputs/zhongcheng-wenshang-operations-first-event-evidence-runbook.md | YES | 7920 | c5601b28ec8ad74b8ec34fd762eec768935e783ab98102d5b259324c033adb0a |
| outputs | outputs/zhongcheng-wenshang-operations-first-event-runbook-gate.md | YES | 1487 | 7b7b4fddb4c80b6a629a5d4cd88052132b6857788dcdba700a907e7bd6a04ea8 |
| outputs | outputs/zhongcheng-wenshang-operations-evidence-sequence.md | YES | 4703 | 895c0a3034a5b94ffc6f1faea0cd3c390d79b85e5c972830a68b32b659ed677f |
| outputs | outputs/zhongcheng-wenshang-operations-evidence-sequence-gate.md | YES | 1451 | 6564e193bc1d60aacf99c2dcdaf18840e7aca800efd9bf38ee85f6f47797b213 |
| outputs | outputs/zhongcheng-wenshang-operations-rehearsal-gate.md | YES | 2007 | e6334f78d7da87cb7335e99843da0ad957a1f09523622c390ad2686e8606eeb8 |
| outputs | outputs/zhongcheng-wenshang-compliance-copy-gate.md | YES | 1897 | 350d47bf9720fb3e060c8c4cd2623f828861b8e7b18a581ec804cc626bb464c3 |
| outputs | outputs/zhongcheng-wenshang-external-blocker-dependency-map-gate.md | YES | 7962 | 581ec378f1a6e0cd81063afb29de44693b9ce82e57614685253f25dc3d272441 |
| outputs | outputs/zhongcheng-wenshang-first-event-sop-pack.md | YES | 7383 | f19774a8a4498824b317a11918798a1980a47d5186586fa951840a40f3860790 |
| outputs | outputs/zhongcheng-wenshang-first-event-sop-pack-gate.md | YES | 1535 | b6ab91caa30d2e1b975bc7c67afc16521359aa7ff7353eab05739bb716554b1e |
| outputs | outputs/zhongcheng-wenshang-repository-secret-redaction-gate.md | YES | 2457 | 7526b5c2fb1fdb180037bc2b95b1b073b44add4640f7e270ea5b329d9017c030 |
| outputs | outputs/zhongcheng-wenshang-pilot-metrics-evidence-template.md | YES | 5991 | 07f3ef56045e55be2a4c623bfa3f4389c09459f08f36ce28685013e892138721 |
| outputs | outputs/zhongcheng-wenshang-pilot-metrics-evidence-gate.md | YES | 3645 | 2f4e83ff681210d6c64ffa390b0190474eafa4d075c311fb04a951e3c0a349cb |
| outputs | outputs/zhongcheng-wenshang-pilot-metrics-evidence-runbook.md | YES | 8878 | f523a81b75bb39f04668b0beee11826f2acc56e9a70fbc99b0393926ce7c8438 |
| outputs | outputs/zhongcheng-wenshang-pilot-metrics-runbook-gate.md | YES | 1616 | 26d81a0c4b0487621e98b5bbebd2065f0d6dcc55f4ec01a1d8bd0c45628843a2 |
| outputs | outputs/zhongcheng-wenshang-data-protection-runbook-gate.md | YES | 1443 | 635bcda59dc00584f7aeed034a0b67be7bdedd40f3906470d280486dcd00d9e9 |
| outputs | outputs/zhongcheng-wenshang-wechat-platform-runbook-gate.md | YES | 1373 | 8a1bd86e707659229356cd9fcdc70ed30e52211f7c4f9def76e00fd52083cef3 |
| outputs | outputs/zhongcheng-wenshang-wechat-screenshot-manifest-gate.md | YES | 2108 | 42def09bbbefb57dd7bd22760404b8aebb1ad6d4553ad6d76dda2867819cc0a2 |
| outputs | outputs/zhongcheng-wenshang-release-review-packet-index.md | YES | 38353 | ee4abcaee46e413a84e516aab0c6abc1e422b21a7d45a1acf2a134af7b6ed969 |
| outputs | outputs/zhongcheng-wenshang-release-review-packet-gate.md | YES | 1985 | 4eea80f724eac0f8854fdeed3017794eedf766990bc34cc9f4a979e767e87071 |
| outputs | outputs/zhongcheng-wenshang-source-control-readiness-gate.md | YES | 6209 | fff9551c068c292e3dbf5f6ce97fb2a1eeb50b892d1bbd0cf0268a0def182aab |
| outputs | outputs/zhongcheng-wenshang-remote-repository-evidence-template.md | YES | 4861 | 63e2dbca0c2e74ef045464d57ba63bede5fa6d925d27743e93530fcfbcfc0b27 |
| outputs | outputs/zhongcheng-wenshang-remote-repository-evidence-gate.md | YES | 4098 | cc31ae61a54fdbf77516db1763cc8ef8e74d13bcef5c78a6301f24fab2f16955 |
| outputs | outputs/zhongcheng-wenshang-remote-repository-handoff-runbook.md | YES | 6174 | 85c569768f6c3788c3c8ea182c14c871c36cd67a4a74f499e6d93dd223d1f67d |
| outputs | outputs/zhongcheng-wenshang-remote-repository-handoff-runbook-gate.md | YES | 1438 | bbb3a80ba89cb19de4508421bd2ffe1095e5cfaedfd4352cd41c8aad17662ca8 |
| outputs | outputs/zhongcheng-wenshang-wechat-platform-evidence-template.md | YES | 5868 | 6dc69cf4b146b5649a68a4eb545211b5cea0fd04f1fab4c482bb8ebb0750bdb0 |
| outputs | outputs/zhongcheng-wenshang-wechat-platform-evidence-gate.md | YES | 4357 | 9bc9aedd1eedb3046ddefd1a909cbb192f23871467927f070cc49175f2983bc3 |
| outputs | outputs/zhongcheng-wenshang-wechat-screenshot-manifest-template.md | YES | 4927 | 9cc6fe1d5519dc5042c3d8906e111dcd0ba0a6ec3eaf21f474e13914bc44dd31 |
| outputs | outputs/zhongcheng-wenshang-data-protection-evidence-template.md | YES | 6074 | 57634c7785048072adff46b7738423a274df1303744370c9ba81b101d4e0852a |
| outputs | outputs/zhongcheng-wenshang-data-protection-evidence-gate.md | YES | 4047 | 049946ee0a31f0a2ca0264e49533daba15a9edc0349c1a781d02f2e7bacaddcb |
| outputs | outputs/zhongcheng-wenshang-backup-restore-evidence-template.md | YES | 4898 | ca73ea137d1d2bced80814366316067c757d487121c9cf2c91b8762970b3fea4 |
| outputs | outputs/zhongcheng-wenshang-ci-readiness-gate.md | YES | 2422 | d69856fa3dd85dc40fdb7e2be2a12dc22bf0905fbb9086a45c08e7165632e377 |
| outputs | outputs/zhongcheng-wenshang-release-provenance-report.md | YES | 13925 | 29461b8dd0560e7d06c0fb5bafabbb63d7a37428123b0842c0e9f6bece7af2b9 |
| outputs | outputs/zhongcheng-wenshang-evidence-intake-checklist.md | YES | 12624 | c6c8de078c9f36a5f0ac859012692fa3ed6032f859063caf26e3199b3278015b |
| outputs | outputs/zhongcheng-wenshang-evidence-intake-checklist-gate.md | YES | 2107 | 684146742158ab5078787d2077f57c42bb2928404589e9eeb1f16d4a42ddf6b0 |
| outputs | outputs/zhongcheng-wenshang-evidence-intake-status-report.md | YES | 22269 | e268d3d009dacf766085d1ea6424884810d9a9ea0fe2b91c5e80f557041d7edb |
| outputs | outputs/zhongcheng-wenshang-accepted-evidence-template-pack.md | YES | 6393 | 3b14e7fd4579a89b47e01b9845c291ebb84abd3dc3ac5702e0a7cddfcc548298 |
| outputs | outputs/zhongcheng-wenshang-accepted-evidence-template-pack-gate.md | YES | 2636 | 2160780612d517e6a95a616dc29eb084b63e773c499a5c4fb35407a7c8ceddcd |
| outputs | outputs/zhongcheng-wenshang-first-pilot-resource-request.md | YES | 8305 | a34649eccc8f4833e332153e46d53b1c4e8fde14ea21aa5a3247fd36cc32c1f9 |
| outputs | outputs/zhongcheng-wenshang-first-pilot-resource-request-gate.md | YES | 1520 | 78b6ae5dc6d9e31ed933ad90b5a6bf6bce8d60f8b7fe6af2e6c6c5f4bdc8b7d8 |
| outputs | outputs/zhongcheng-wenshang-owner-evidence-workbench.md | YES | 10470 | 96d24f4486f6b622105ff19993b641ee61198470b2128c66081d2d0144a36b92 |
| outputs | outputs/zhongcheng-wenshang-owner-evidence-workbench-gate.md | YES | 1676 | 532825d8d4435ce74e75ee5b6e238c2fb719cc381242cf89d15268c23c980f28 |
| outputs | outputs/zhongcheng-wenshang-owner-evidence-task-board.md | YES | 15698 | 6bf745a0e72d64f3a701d91bb1cbef2170db29f0b09207c19c554c5d490d7c14 |
| outputs | outputs/zhongcheng-wenshang-owner-evidence-task-board.json | YES | 26742 | b2fc57916f8e85a4cc51d5b6e6d28be3b3140b89807a071969fe318b6d82e022 |
| outputs | outputs/zhongcheng-wenshang-owner-evidence-task-board-gate.md | YES | 1454 | ec50d509e121969fd7121d89a7ee8197a2d76c3ef8c33453e72a1ab2800895e3 |
| outputs | outputs/zhongcheng-wenshang-owner-evidence-packet-map.md | YES | 25006 | 79de853be43ebd2f285d82b7d0491482d39f51af29aea4928f25538ad81f5522 |
| outputs | outputs/zhongcheng-wenshang-owner-evidence-packet-map.json | YES | 47203 | 32313a412526b1a182422f0ea72856f063c08570d315ca56e125c6829c6064e6 |
| outputs | outputs/zhongcheng-wenshang-owner-evidence-packet-map-gate.md | YES | 1744 | 77c31444a8305468cd5fc0c69fcdabdce1e5212ad085e8c6ae6044d6a868c9da |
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

