# Zhongcheng Wenshang Handoff Artifact Manifest Gate

Generated at: 2026-06-24T07:33:42.319Z

Conclusion: HANDOFF_MANIFEST_READY

This gate proves that the named handoff artifacts exist and records SHA-256 checksums for them. It does not prove that the product is pilot-ready, deployed, legally approved, or connected to real WeChat infrastructure.

## Summary

- Artifact count: 178
- Missing count: 0
- Manifest JSON: outputs/zhongcheng-wenshang-handoff-artifact-manifest.json

## Artifacts

| Group | Path | Exists | Bytes | SHA-256 |
|---|---|---|---:|---|
| root | AGENTS.md | YES | 3833 | 71c07e4fdca5f8865580a329079e7b572c2e66c564bdbe0d863bee995a10b875 |
| root | scripts/verify.ps1 | YES | 6475 | d520240321556a0d19259812217d6751ad39fa51e42548c222250e02baf8b0ec |
| root | .github/workflows/trial-readiness.yml | YES | 4184 | 3313372ada31bc5e679329da71389f9e1a8a92ad35fbbadc2ee39680c1e96b4f |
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
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-pilot-metrics-evidence.mjs | YES | 9902 | eff91af2976f2976a74052cc97b1930598591489501fe838eecbe968c33c36f8 |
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
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-release-review-packet.mjs | YES | 8208 | d9d44ffad95bf709fe23f4690dfc39ec21d538fae964ff3c839c45231fe46fc4 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/run-trial-gates.mjs | YES | 24531 | 1fc3419a6115cf48bba599e86c0507403a2591a7ec144a6ff947e94f34e2ad20 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/trial-readiness-audit.mjs | YES | 56524 | e1a4d5c5452783f95756bb361fda334394195605828f9323378e3c48be81b728 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-business-decision-evidence.mjs | YES | 8430 | c90035fe83d768ec17e8236cb1da79077306b3fc47dc80a02e2189c8844159ba |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-technical-deployment-evidence.mjs | YES | 9463 | b66c62906da0cf3e90c415557784c3f4c3c085e9ba71fa2c0f79f51f14d92956 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-ci-readiness.mjs | YES | 9525 | e0f91ec9ff82792d37e06b0f0af0b4bb5a546ebb5fb4be8f6abf848158ceb1a0 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-source-control-readiness.mjs | YES | 6714 | d4dc47716783fb855a5de92cd23d44c52a7adfe34b2484957873484dba0b2ec5 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-remote-repository-evidence.mjs | YES | 9453 | d3585eba755760743b1ac86301507755f3afd6e51cc9741e45c6d4e00100b8f2 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-wechat-platform-evidence.mjs | YES | 10238 | b90d041f9584e0d34d5855961d2afd314297301e5a11645c544373d3e2cc704f |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-data-protection-evidence.mjs | YES | 10711 | db9dd4d8533966aa893fb509cf03415ab8300003b9f7aae5fc1f93de4431d5dd |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-legal-privacy-signoff.mjs | YES | 8302 | e3d9a3fa95b25a191ac099db3e1d87d1a8fb73ea2d67032f0729d2c51171e694 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-operations-first-event.mjs | YES | 8609 | db98b197fde41f9da19ec550e6558c0f9464421f5ea89fb35263daae44cc8679 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/handoff-artifact-manifest.mjs | YES | 23615 | 37fc338d65b3f12ea7cba208a4f021798fa9928d829b561eb57e9ce4e70af14a |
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
| outputs | outputs/zhongcheng-wenshang-business-decision-gate.md | YES | 2424 | 7f0cefcb6f92f960e8c0b87fb8a44cd3fa105eab9b9e2565880d29d0b2a9f9ad |
| outputs | outputs/zhongcheng-wenshang-owner-decision-evidence-runbook.md | YES | 7484 | b8556b1dd664f8ac95ee53b37bbc4360cc28e13f588912edea6e964b31662650 |
| outputs | outputs/zhongcheng-wenshang-owner-decision-runbook-gate.md | YES | 1434 | b30106051696e239ad80916ccea37e8db9796ce8cc5926bc4b43076d8e5af130 |
| outputs | outputs/zhongcheng-wenshang-business-decision-sequence.md | YES | 3911 | 2623dc9bc807e328505e2c5b29987c4534c441f60d8754d1e20d5d4097c473ab |
| outputs | outputs/zhongcheng-wenshang-business-decision-sequence-gate.md | YES | 1384 | 345450c69184a9e402650be80ef15860a270404d84cb84b8dd21546e7a731cd0 |
| outputs | outputs/zhongcheng-wenshang-technical-deployment-evidence-template.md | YES | 2547 | 3d21c2632ffcb31e6ce5460aa1a050f4d3e73ccf8a0abe0a93aaba4502a9eede |
| outputs | outputs/zhongcheng-wenshang-technical-deployment-evidence-gate.md | YES | 2537 | b1f96bedd593add84a457073acdac160a7bccd5e4b33853b78b406fc5306eb43 |
| outputs | outputs/zhongcheng-wenshang-technical-deployment-evidence-runbook.md | YES | 6555 | cbf967443817635e84a6d863c554a70eed41d4663af6017a1cf950275c8427eb |
| outputs | outputs/zhongcheng-wenshang-technical-deployment-runbook-gate.md | YES | 1527 | e828defd817d23f8cec0af39c802dd519066c02b2e1ba2ac84878c5cb752694f |
| outputs | outputs/zhongcheng-wenshang-technical-evidence-sequence.md | YES | 9113 | 38ff2493e31703304b9143b7ad9476f513792f14d68c37aa5037157339ec89e1 |
| outputs | outputs/zhongcheng-wenshang-technical-evidence-sequence-gate.md | YES | 1472 | c7b6cf908b2ff4e423b6b0cb1f1370ee186c88d379e128163f08e2ec0eca69ec |
| outputs | outputs/zhongcheng-wenshang-technical-go-live-handoff-pack.md | YES | 8130 | 530c413cd524f59739ea7cefe42d57ecd9594fa1ce7d29b1a5eb0ebf556feed7 |
| outputs | outputs/zhongcheng-wenshang-technical-go-live-handoff-gate.md | YES | 1625 | 63f6269b1ed60858437378c6781ae46a52fcce570956f0d9d55d7d2de86c64a6 |
| outputs | outputs/zhongcheng-wenshang-api-trial-compose-gate.md | YES | 2171 | 109b7b3bcdd3c9d0e49581ef6700ca529f609bb7e4a2b3fffe87424c1b7c30e4 |
| outputs | outputs/zhongcheng-wenshang-database-handoff-gate.md | YES | 2566 | abab859f8933105c4f6f5b2734a6c0f2f304cfea5f89c182dabb8bcf58ebb643 |
| outputs | outputs/zhongcheng-wenshang-api-contract-collection.json | YES | 12920 | 5af64ff63c71e2bd672ee892bd06ca5085fd194cfac6a0dc1796c066e627e7c4 |
| outputs | outputs/zhongcheng-wenshang-api-contract-collection-gate.md | YES | 983 | 1dedc46faaef990bb7a9dc40657f005f6e21e8d7f00c0c32e6c0cad208618bac |
| outputs | outputs/zhongcheng-wenshang-wechat-login-chain-gate.md | YES | 2039 | d5cc37ff0525face7045866bcddc2f16ab3bf0f495f115d095cd48fde7e74366 |
| outputs | outputs/zhongcheng-wenshang-api-observability-handoff-gate.md | YES | 1926 | a1c7512f9552611515226882e3fe599ba75fe7547f51a90ebe3e0a5e3e06d6d2 |
| outputs | outputs/zhongcheng-wenshang-http-security-headers-gate.md | YES | 1769 | 7bf8552a42000f602649febe20888ca4cf40013e57ffb495fc31cf7b200f05d9 |
| outputs | outputs/zhongcheng-wenshang-trial-config-handoff-gate.md | YES | 2820 | 163a4894985460725a845cf2c2d9c1b6e92f4bb832d1432e5768180f7661a07b |
| outputs | outputs/zhongcheng-wenshang-trial-env-file-gate.md | YES | 2681 | 1c3fafc8054ea6f0ce8705b5944063924a275b2b283a338a336401c0b9a220da |
| outputs | outputs/zhongcheng-wenshang-backup-restore-drill-gate.md | YES | 1935 | da08306324015391fad1e95f3c2a32360668e6e4910e5303eaa31e23a4ba8cfc |
| outputs | outputs/zhongcheng-wenshang-backup-restore-evidence-pack-gate.md | YES | 2337 | 45dd2c1d7e500752e7d22be72be82686aa46435d328f9f77187cca921adbcdeb |
| outputs | outputs/zhongcheng-wenshang-migration-rollback-runbook-gate.md | YES | 1900 | a516d615a57b7e093423133c8f3a0c6a48cb0ed4b27d8e8f0a60f7d8dd77fd99 |
| outputs | outputs/zhongcheng-wenshang-miniapp-api-contract-alignment-gate.md | YES | 1053 | 3c330e9bdee6110e87733b5e77db90117001b0d32a4abc629256230a743dc38e |
| outputs | outputs/zhongcheng-wenshang-mock-fallback-boundary-gate.md | YES | 1144 | b5826a6a5be043547dc2aad0436543370c510f7c5f4b3e0e2b5ccb956579875d |
| outputs | outputs/zhongcheng-wenshang-dev-login-boundary-gate.md | YES | 1062 | 2e648f2b576dbe5c8b588cf87e652e6e71de5643d50b3599553bb3f8256c8c92 |
| outputs | outputs/zhongcheng-wenshang-legal-privacy-signoff-template.md | YES | 2193 | 1f8755e5c43eef21d032aa28874a9b8ca48d41bc1d5b6de2f8e6eb6012b2cf53 |
| outputs | outputs/zhongcheng-wenshang-legal-privacy-signoff-gate.md | YES | 2433 | 0c0bc55b54d85c6761f9a0d81dc205b00105c26a4c98eaf2dc1f0e400d915a28 |
| outputs | outputs/zhongcheng-wenshang-legal-privacy-wording-pack.md | YES | 9854 | 9737cdfbcf70f20330b1313f61d6fca8312754a17c8d17e16671b60f236d88c7 |
| outputs | outputs/zhongcheng-wenshang-legal-privacy-wording-pack-gate.md | YES | 1473 | d6cb4d48aa2a8eaeee22eaff9f94c0a73d943d1fa54ee8dd192b3903fe7b2ed6 |
| outputs | outputs/zhongcheng-wenshang-legal-privacy-sequence.md | YES | 4746 | 126d96920eae3c846532472825e4fe2c46922549f291de3427f72854f5ac65b0 |
| outputs | outputs/zhongcheng-wenshang-legal-privacy-sequence-gate.md | YES | 1436 | 7b09c6736d3bad761bf10c89779e45a9c6b1849eb50104590c390789b9957248 |
| outputs | outputs/zhongcheng-wenshang-operations-first-event-evidence-template.md | YES | 1895 | bb54506626175e1fcf38549e29c21ac020ed57a8ff6e0986c2b74deff4173e76 |
| outputs | outputs/zhongcheng-wenshang-operations-first-event-gate.md | YES | 2337 | 981c63ad04ecfa187ae086197a5e1b7301dc546f39f4a1a11e5a455b096525de |
| outputs | outputs/zhongcheng-wenshang-operations-first-event-evidence-runbook.md | YES | 7920 | c5601b28ec8ad74b8ec34fd762eec768935e783ab98102d5b259324c033adb0a |
| outputs | outputs/zhongcheng-wenshang-operations-first-event-runbook-gate.md | YES | 1487 | edb9de59e5d3f919855f7a15e8eebb4e323c995041d725330ab91d96ea11fc7d |
| outputs | outputs/zhongcheng-wenshang-operations-evidence-sequence.md | YES | 4703 | 895c0a3034a5b94ffc6f1faea0cd3c390d79b85e5c972830a68b32b659ed677f |
| outputs | outputs/zhongcheng-wenshang-operations-evidence-sequence-gate.md | YES | 1451 | 23c6791540a54555809529b7d1a531968c34f3e42e663baa2ad55ef174e0bede |
| outputs | outputs/zhongcheng-wenshang-operations-rehearsal-gate.md | YES | 2007 | f13dc76e70b28ae72c71ebe986f74dc33d65936c79444438d2135a60c17bcc93 |
| outputs | outputs/zhongcheng-wenshang-compliance-copy-gate.md | YES | 1897 | 737a00eb49e77c2e468b67eb8515485423d0595a7c511eee2b25f79ed5fc2d39 |
| outputs | outputs/zhongcheng-wenshang-external-blocker-dependency-map-gate.md | YES | 7962 | 5f6e499a8e45f58c1feb56b7425da97e8df64ec168ca5f497cb7c2683764807d |
| outputs | outputs/zhongcheng-wenshang-first-event-sop-pack.md | YES | 7383 | f19774a8a4498824b317a11918798a1980a47d5186586fa951840a40f3860790 |
| outputs | outputs/zhongcheng-wenshang-first-event-sop-pack-gate.md | YES | 1535 | c12cf7143cb45ebfec9ecdd9f5177d3080ba978e88e4b9a649f95c91ad0b3752 |
| outputs | outputs/zhongcheng-wenshang-repository-secret-redaction-gate.md | YES | 2457 | 3c2fc2b6a7d8eb0d3d826cfd50bf4572fdf695d1a465b7054eee0132057f346b |
| outputs | outputs/zhongcheng-wenshang-pilot-metrics-evidence-template.md | YES | 4423 | 8085295ea8bef6d50df85f1093f476cb4692536fde13642d041c32da2c224f81 |
| outputs | outputs/zhongcheng-wenshang-pilot-metrics-evidence-gate.md | YES | 2746 | 86a738d3138edddce39ce2a67544a4bfe15ef323ffff2a13a442900b4e445481 |
| outputs | outputs/zhongcheng-wenshang-pilot-metrics-evidence-runbook.md | YES | 8878 | f523a81b75bb39f04668b0beee11826f2acc56e9a70fbc99b0393926ce7c8438 |
| outputs | outputs/zhongcheng-wenshang-pilot-metrics-runbook-gate.md | YES | 1616 | eacbf65f29d72b0a1f8e4136261674c64c64c5142122d281dc0d652a2ce2ebc5 |
| outputs | outputs/zhongcheng-wenshang-data-protection-runbook-gate.md | YES | 1443 | 8c73f2e0419bed0f6430884cd6541ee31d060a5794d83e0a9ff65cf93b7f3cdc |
| outputs | outputs/zhongcheng-wenshang-wechat-platform-runbook-gate.md | YES | 1373 | 18a3f0b65adfce857ca9aa9641ee2ce7e4b7d4e61efbf593b08de8fb1083955b |
| outputs | outputs/zhongcheng-wenshang-wechat-screenshot-manifest-gate.md | YES | 2108 | 26bbe50bcbed3e2ee9bcdc9b3b94d0597a3b3a05f2fa07489e738d4c1b9b446b |
| outputs | outputs/zhongcheng-wenshang-release-review-packet-index.md | YES | 37409 | d659b6b661d6a01c344774a3ed1f3cef3f9cf829d6f530f44e77a0661899f821 |
| outputs | outputs/zhongcheng-wenshang-release-review-packet-gate.md | YES | 1985 | 7b19f59c35c20253779ed0bbaa6d4a1f832ffe9d8bae49d30b4d8cd4f174734d |
| outputs | outputs/zhongcheng-wenshang-source-control-readiness-gate.md | YES | 6057 | ca4d2c884f98c588a5b72752dffb06193b7b919524722c97082171a8d1a7331f |
| outputs | outputs/zhongcheng-wenshang-remote-repository-evidence-template.md | YES | 2546 | 007ab153d051c43fbe0266ca9a5660b3328ff059c65098934bf6268c6bea6cf5 |
| outputs | outputs/zhongcheng-wenshang-remote-repository-evidence-gate.md | YES | 2536 | cba42b92b3cbd4d46a197a22df519d537f90f9ac44f5bad6feb47109fb573a96 |
| outputs | outputs/zhongcheng-wenshang-remote-repository-handoff-runbook.md | YES | 6174 | 85c569768f6c3788c3c8ea182c14c871c36cd67a4a74f499e6d93dd223d1f67d |
| outputs | outputs/zhongcheng-wenshang-remote-repository-handoff-runbook-gate.md | YES | 1438 | 79f8fa7e486ce8c0f5c470299e5809a4e6ed23e37b6f41844103139395cbde46 |
| outputs | outputs/zhongcheng-wenshang-wechat-platform-evidence-template.md | YES | 3378 | 9b8bee377a9f625d715d27abcbf5c924862b371bcce4f8d2c218154eb445b11c |
| outputs | outputs/zhongcheng-wenshang-wechat-platform-evidence-gate.md | YES | 2637 | 1acd7e808af08f2f6c90fa38555e0b588159c582c828c7aa48bf283d19dbe612 |
| outputs | outputs/zhongcheng-wenshang-wechat-screenshot-manifest-template.md | YES | 4927 | 9cc6fe1d5519dc5042c3d8906e111dcd0ba0a6ec3eaf21f474e13914bc44dd31 |
| outputs | outputs/zhongcheng-wenshang-data-protection-evidence-template.md | YES | 3983 | 436faf7086538b9f8f9f20bf0f02a94b283ae133f0151b0b5c6cdf49b3796a9d |
| outputs | outputs/zhongcheng-wenshang-data-protection-evidence-gate.md | YES | 2808 | 6c000bff70ee5f8d03b569ec7e900125f0c50d4216e31b70d70a61cf84fabf67 |
| outputs | outputs/zhongcheng-wenshang-backup-restore-evidence-template.md | YES | 4898 | ca73ea137d1d2bced80814366316067c757d487121c9cf2c91b8762970b3fea4 |
| outputs | outputs/zhongcheng-wenshang-ci-readiness-gate.md | YES | 2422 | e8e544aad301d035808a77b910db475ab115b862ef47735d4e398eb0adf311ad |
| outputs | outputs/zhongcheng-wenshang-release-provenance-report.md | YES | 13431 | 792dbd7187b108efbd0e2a947f84508f9f8b2dfb1e4cc1de862ccdbf12241831 |
| outputs | outputs/zhongcheng-wenshang-evidence-intake-checklist.md | YES | 12624 | c6c8de078c9f36a5f0ac859012692fa3ed6032f859063caf26e3199b3278015b |
| outputs | outputs/zhongcheng-wenshang-evidence-intake-checklist-gate.md | YES | 2107 | 5a58be147f150bb6d084459d7b7c01b77e30d8d59c5827aa5a49e8fb8c731c22 |
| outputs | outputs/zhongcheng-wenshang-evidence-intake-status-report.md | YES | 22269 | b0bfeb5bd0787d3bdcb8295c4a8fc38e08391f0a940e917f27ab10827f5bc0be |
| outputs | outputs/zhongcheng-wenshang-accepted-evidence-template-pack.md | YES | 6393 | 3b14e7fd4579a89b47e01b9845c291ebb84abd3dc3ac5702e0a7cddfcc548298 |
| outputs | outputs/zhongcheng-wenshang-accepted-evidence-template-pack-gate.md | YES | 2636 | c2d47af5050dcc10e300e24f2ab7f1e03edf0f8cb65eea69dc662da3ec72e4d1 |
| outputs | outputs/zhongcheng-wenshang-first-pilot-resource-request.md | YES | 8305 | a34649eccc8f4833e332153e46d53b1c4e8fde14ea21aa5a3247fd36cc32c1f9 |
| outputs | outputs/zhongcheng-wenshang-first-pilot-resource-request-gate.md | YES | 1520 | 37eb332963373d40691304f780ba2a034b831c1b9af501f923d5c60644a73a92 |
| outputs | outputs/zhongcheng-wenshang-owner-evidence-workbench.md | YES | 10470 | 96d24f4486f6b622105ff19993b641ee61198470b2128c66081d2d0144a36b92 |
| outputs | outputs/zhongcheng-wenshang-owner-evidence-workbench-gate.md | YES | 1676 | 2ea4114f7eae03128b46aafda1cfeee6cd9577b6f58e5d311c2e3923b7b4be65 |
| outputs | outputs/zhongcheng-wenshang-owner-evidence-task-board.md | YES | 15698 | 6bf745a0e72d64f3a701d91bb1cbef2170db29f0b09207c19c554c5d490d7c14 |
| outputs | outputs/zhongcheng-wenshang-owner-evidence-task-board.json | YES | 26742 | b2fc57916f8e85a4cc51d5b6e6d28be3b3140b89807a071969fe318b6d82e022 |
| outputs | outputs/zhongcheng-wenshang-owner-evidence-task-board-gate.md | YES | 1454 | 11006c62affcd9ea44ef7121c62279cb7643dd123ed0728de8ad216665f62f75 |
| outputs | outputs/zhongcheng-wenshang-owner-evidence-packet-map.md | YES | 25006 | 79de853be43ebd2f285d82b7d0491482d39f51af29aea4928f25538ad81f5522 |
| outputs | outputs/zhongcheng-wenshang-owner-evidence-packet-map.json | YES | 47203 | 32313a412526b1a182422f0ea72856f063c08570d315ca56e125c6829c6064e6 |
| outputs | outputs/zhongcheng-wenshang-owner-evidence-packet-map-gate.md | YES | 1744 | bcf31fd3782036aae2dfad7b9a59b7cf07f76de3d0007af844cd7837f8b38ece |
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

