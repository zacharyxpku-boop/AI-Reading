# Zhongcheng Wenshang Handoff Artifact Manifest Gate

Generated at: 2026-06-24T06:20:21.778Z

Conclusion: HANDOFF_MANIFEST_READY

This gate proves that the named handoff artifacts exist and records SHA-256 checksums for them. It does not prove that the product is pilot-ready, deployed, legally approved, or connected to real WeChat infrastructure.

## Summary

- Artifact count: 155
- Missing count: 0
- Manifest JSON: outputs/zhongcheng-wenshang-handoff-artifact-manifest.json

## Artifacts

| Group | Path | Exists | Bytes | SHA-256 |
|---|---|---|---:|---|
| root | AGENTS.md | YES | 3833 | 71c07e4fdca5f8865580a329079e7b572c2e66c564bdbe0d863bee995a10b875 |
| root | scripts/verify.ps1 | YES | 5557 | ec098f167580a4186dcfa88e2370d2e54f819bf23169337000ff7eb0393b1ea2 |
| root | .github/workflows/trial-readiness.yml | YES | 3103 | f6043a439fba37e78c0b72b8c1f6bba6034ce2cb36bf841aa1e8eace9f66f16e |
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
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-evidence-intake-checklist.mjs | YES | 10262 | 0c1a7e6152876df03c7f8a43cfbf9ccc73e26bf0a4cab9cd5a4dec95e8c032f1 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-release-review-packet.mjs | YES | 7202 | 90acd4e39eb59b8d140a9aa13d4e8e710a90747055aaacffe44792c14d674a8c |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/run-trial-gates.mjs | YES | 21381 | bc4150aa1aa14ffc7b929d2627951069c1d7dbe01fe1b5cfc69b789dbc225b61 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/trial-readiness-audit.mjs | YES | 49098 | 943f4c687a5f380fa810e7b0096554f3dc5ecf61f369b5c9bc9fc843a26c944d |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-business-decision-evidence.mjs | YES | 8430 | c90035fe83d768ec17e8236cb1da79077306b3fc47dc80a02e2189c8844159ba |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-technical-deployment-evidence.mjs | YES | 9463 | b66c62906da0cf3e90c415557784c3f4c3c085e9ba71fa2c0f79f51f14d92956 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-ci-readiness.mjs | YES | 8549 | 3dcd4f14deab88444ac51ff55246366cb6945ebb47b8089cb733b209e5f01809 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-source-control-readiness.mjs | YES | 6714 | d4dc47716783fb855a5de92cd23d44c52a7adfe34b2484957873484dba0b2ec5 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-remote-repository-evidence.mjs | YES | 9453 | d3585eba755760743b1ac86301507755f3afd6e51cc9741e45c6d4e00100b8f2 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-wechat-platform-evidence.mjs | YES | 10238 | b90d041f9584e0d34d5855961d2afd314297301e5a11645c544373d3e2cc704f |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-data-protection-evidence.mjs | YES | 10711 | db9dd4d8533966aa893fb509cf03415ab8300003b9f7aae5fc1f93de4431d5dd |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-legal-privacy-signoff.mjs | YES | 8302 | e3d9a3fa95b25a191ac099db3e1d87d1a8fb73ea2d67032f0729d2c51171e694 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/verify-operations-first-event.mjs | YES | 8609 | db98b197fde41f9da19ec550e6558c0f9464421f5ea89fb35263daae44cc8679 |
| miniapp | work/zhongcheng-wenshang-miniapp/scripts/handoff-artifact-manifest.mjs | YES | 20274 | ceb16ef0dc2a23140436d78b1eab261a6bbf4cde3db25e81649172d549736525 |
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
| outputs | outputs/zhongcheng-wenshang-business-decision-gate.md | YES | 2424 | c6a03ab4e719b16acca6fe5b301c28b1cfa403630ecf59b8c904ebbe46411bd7 |
| outputs | outputs/zhongcheng-wenshang-owner-decision-evidence-runbook.md | YES | 7484 | b8556b1dd664f8ac95ee53b37bbc4360cc28e13f588912edea6e964b31662650 |
| outputs | outputs/zhongcheng-wenshang-owner-decision-runbook-gate.md | YES | 1434 | 2807d67672994902657f54c3ffc3ea3043a92ef0ee267a05b218e5f4dbfd462b |
| outputs | outputs/zhongcheng-wenshang-technical-deployment-evidence-template.md | YES | 2547 | 3d21c2632ffcb31e6ce5460aa1a050f4d3e73ccf8a0abe0a93aaba4502a9eede |
| outputs | outputs/zhongcheng-wenshang-technical-deployment-evidence-gate.md | YES | 2537 | bde270b8b9498580183ea5ff152307732d29cc246571e12e18d838d252d613d4 |
| outputs | outputs/zhongcheng-wenshang-technical-deployment-evidence-runbook.md | YES | 6555 | cbf967443817635e84a6d863c554a70eed41d4663af6017a1cf950275c8427eb |
| outputs | outputs/zhongcheng-wenshang-technical-deployment-runbook-gate.md | YES | 1527 | f228603c808b8b9c0b60fae492e3235e9bb896f94ea7acc9a603ba1cb69673e7 |
| outputs | outputs/zhongcheng-wenshang-technical-go-live-handoff-pack.md | YES | 8130 | 530c413cd524f59739ea7cefe42d57ecd9594fa1ce7d29b1a5eb0ebf556feed7 |
| outputs | outputs/zhongcheng-wenshang-technical-go-live-handoff-gate.md | YES | 1625 | 66f5e125b7e60aff0c8a0ca5932a2ff8b46ec68fa520b188a0010afc6d857a63 |
| outputs | outputs/zhongcheng-wenshang-api-trial-compose-gate.md | YES | 2171 | 402b1b42ee121342f8e13bf088b1be96468b936443cc209980c003ec78810024 |
| outputs | outputs/zhongcheng-wenshang-database-handoff-gate.md | YES | 2566 | 4cf0c70d8564e0ec46528af13a903854211d559002d34d09359ce4bb3dd9e687 |
| outputs | outputs/zhongcheng-wenshang-api-contract-collection.json | YES | 12920 | 5af64ff63c71e2bd672ee892bd06ca5085fd194cfac6a0dc1796c066e627e7c4 |
| outputs | outputs/zhongcheng-wenshang-api-contract-collection-gate.md | YES | 983 | 7e4b9240ffaecd0c2ebfc9c5289e875e38ece7d92fa30f547964f220fe0ef150 |
| outputs | outputs/zhongcheng-wenshang-wechat-login-chain-gate.md | YES | 2039 | 5331ff83e21a408bc31a55a8c15c8b4337646a3e788a43efeededfe55ec11434 |
| outputs | outputs/zhongcheng-wenshang-api-observability-handoff-gate.md | YES | 1926 | 4b7a908301732e756b315d0f760eba565865bfc6758cbacd75406b400776c128 |
| outputs | outputs/zhongcheng-wenshang-http-security-headers-gate.md | YES | 1769 | 651a4760bd5c45c186fc59d37697b4921658981f81c5cd8b95b83092c65bd264 |
| outputs | outputs/zhongcheng-wenshang-trial-config-handoff-gate.md | YES | 2820 | 618b9018b1eefa23df659f98f2e3b27b503e201b404a1bc6f255348f783c4f65 |
| outputs | outputs/zhongcheng-wenshang-trial-env-file-gate.md | YES | 2681 | 08b8ac1f592552a6b1a04cc7c9962d296f341c1fe23c4d6860afa27476f4b9f2 |
| outputs | outputs/zhongcheng-wenshang-backup-restore-drill-gate.md | YES | 1935 | d0fea3ce06f926c80066615bacaf5d14114fde2ce8d7c34fe6ce3f5891c045c3 |
| outputs | outputs/zhongcheng-wenshang-backup-restore-evidence-pack-gate.md | YES | 2337 | 7d2ed7dc798973d446750708d71c6ccc89b05c4938e99c563bdf674d5674d0a0 |
| outputs | outputs/zhongcheng-wenshang-migration-rollback-runbook-gate.md | YES | 1900 | 95a3ed516deeb7dfec356b4b41943685d27fc4ac678f4407d0566297758fb27f |
| outputs | outputs/zhongcheng-wenshang-miniapp-api-contract-alignment-gate.md | YES | 1053 | defc310a444d799d8af6a25b0b4459a3cb200a2b247899c9f8fb5fc1f84aa548 |
| outputs | outputs/zhongcheng-wenshang-mock-fallback-boundary-gate.md | YES | 1144 | b97e87ab374b4540f822c62f6e7226680fd34e212e7b3b052bc72ec8f2507225 |
| outputs | outputs/zhongcheng-wenshang-dev-login-boundary-gate.md | YES | 1062 | 6804c85dc78b6cb42571380e5902194de968526e8c7e8b78a6c18acbc6ad489d |
| outputs | outputs/zhongcheng-wenshang-legal-privacy-signoff-template.md | YES | 2193 | 1f8755e5c43eef21d032aa28874a9b8ca48d41bc1d5b6de2f8e6eb6012b2cf53 |
| outputs | outputs/zhongcheng-wenshang-legal-privacy-signoff-gate.md | YES | 2433 | c6cf1deeb3451be11b0cb2174a076f7e282cf537a19a1b5fc58e1c604bbce1c4 |
| outputs | outputs/zhongcheng-wenshang-legal-privacy-wording-pack.md | YES | 9854 | 9737cdfbcf70f20330b1313f61d6fca8312754a17c8d17e16671b60f236d88c7 |
| outputs | outputs/zhongcheng-wenshang-legal-privacy-wording-pack-gate.md | YES | 1473 | 20246dbed842246c16aa996935f14eb317537fb5e6d3f6facb7c35f286adee9d |
| outputs | outputs/zhongcheng-wenshang-operations-first-event-evidence-template.md | YES | 1895 | bb54506626175e1fcf38549e29c21ac020ed57a8ff6e0986c2b74deff4173e76 |
| outputs | outputs/zhongcheng-wenshang-operations-first-event-gate.md | YES | 2337 | dbb2e8d985c32868707255c177ff68a9ef71c8cdf4d7edd98522b12e312b2c23 |
| outputs | outputs/zhongcheng-wenshang-operations-first-event-evidence-runbook.md | YES | 7920 | c5601b28ec8ad74b8ec34fd762eec768935e783ab98102d5b259324c033adb0a |
| outputs | outputs/zhongcheng-wenshang-operations-first-event-runbook-gate.md | YES | 1487 | e60de0011e21342af6210ee72f6f3af9193632a5bded8da11cad2acc46635f3e |
| outputs | outputs/zhongcheng-wenshang-operations-rehearsal-gate.md | YES | 2007 | a6644be7a490bd1e4035c7a264cab6f58733e3eaa442f6a8c35c16e08d8b610d |
| outputs | outputs/zhongcheng-wenshang-compliance-copy-gate.md | YES | 1897 | d774c0636573cca69b4b32425684613a08a91001e7d83d7fc012c95814c94ca1 |
| outputs | outputs/zhongcheng-wenshang-external-blocker-dependency-map-gate.md | YES | 7962 | 9ed1241a1085fd46dba82e57275b92bc46634646e7bd6d6b281fb92560793655 |
| outputs | outputs/zhongcheng-wenshang-first-event-sop-pack.md | YES | 7383 | f19774a8a4498824b317a11918798a1980a47d5186586fa951840a40f3860790 |
| outputs | outputs/zhongcheng-wenshang-first-event-sop-pack-gate.md | YES | 1535 | 938d778be02c3e53b9a21449a045ec0180f7dde46623d89a108c4a4e9683a2e6 |
| outputs | outputs/zhongcheng-wenshang-repository-secret-redaction-gate.md | YES | 2457 | 3489923d95ac6976dbabc42ea2b1b587607326dc5dfce091400abf2faf409ebb |
| outputs | outputs/zhongcheng-wenshang-pilot-metrics-evidence-template.md | YES | 4423 | 8085295ea8bef6d50df85f1093f476cb4692536fde13642d041c32da2c224f81 |
| outputs | outputs/zhongcheng-wenshang-pilot-metrics-evidence-gate.md | YES | 2746 | d0e223eb67e1fb7d6ca1544f4cc6dfe625a85a33325ebdd5fbbe622298468664 |
| outputs | outputs/zhongcheng-wenshang-pilot-metrics-evidence-runbook.md | YES | 8878 | f523a81b75bb39f04668b0beee11826f2acc56e9a70fbc99b0393926ce7c8438 |
| outputs | outputs/zhongcheng-wenshang-pilot-metrics-runbook-gate.md | YES | 1616 | 8786e51f1e5c918fd1456db56caad7d5e9f941fb27d8f9832c0fd9a3ca68d3a4 |
| outputs | outputs/zhongcheng-wenshang-data-protection-runbook-gate.md | YES | 1443 | 59c36efd26dce5fc846f612fafb894091507c1f9b24ac59c710690d2b78d2644 |
| outputs | outputs/zhongcheng-wenshang-wechat-platform-runbook-gate.md | YES | 1373 | e019b841796901af054fcfe651f8cd944562803a249d3cf25f94de6b564d1652 |
| outputs | outputs/zhongcheng-wenshang-release-review-packet-index.md | YES | 31015 | 2c682fb4a0df6441dbd96f54c2ab8416f7c29ff681d1b90b7b46e4ab572a3acc |
| outputs | outputs/zhongcheng-wenshang-release-review-packet-gate.md | YES | 1985 | 21bf087bb1314d4bedee5b8c252e10e81f1d33ed6196f43eb60f0f573c58129b |
| outputs | outputs/zhongcheng-wenshang-source-control-readiness-gate.md | YES | 6727 | 92fbf26ab6cd9f5d84dba86fb18f66c4a1763ee40645237982771c89d226f1be |
| outputs | outputs/zhongcheng-wenshang-remote-repository-evidence-template.md | YES | 2546 | 007ab153d051c43fbe0266ca9a5660b3328ff059c65098934bf6268c6bea6cf5 |
| outputs | outputs/zhongcheng-wenshang-remote-repository-evidence-gate.md | YES | 2536 | c185dbde9a23817fc92233f28729d7654daf3e29ab9df282fad3be8bc5144796 |
| outputs | outputs/zhongcheng-wenshang-remote-repository-handoff-runbook.md | YES | 6174 | 85c569768f6c3788c3c8ea182c14c871c36cd67a4a74f499e6d93dd223d1f67d |
| outputs | outputs/zhongcheng-wenshang-remote-repository-handoff-runbook-gate.md | YES | 1438 | f44f6078949d98b598c1ad75841fa38abadcef27fd602239d94d01a01c60a02c |
| outputs | outputs/zhongcheng-wenshang-wechat-platform-evidence-template.md | YES | 3378 | 9b8bee377a9f625d715d27abcbf5c924862b371bcce4f8d2c218154eb445b11c |
| outputs | outputs/zhongcheng-wenshang-wechat-platform-evidence-gate.md | YES | 2637 | 3301211fca8932fd8ff9f58c4cd0bb5b3c08e4e8919a26fa266278432523098d |
| outputs | outputs/zhongcheng-wenshang-data-protection-evidence-template.md | YES | 3983 | 436faf7086538b9f8f9f20bf0f02a94b283ae133f0151b0b5c6cdf49b3796a9d |
| outputs | outputs/zhongcheng-wenshang-data-protection-evidence-gate.md | YES | 2808 | 25e37258cd9f5f11ccaf68e51782106fde646fb715ca5a89a8811ea3ae035074 |
| outputs | outputs/zhongcheng-wenshang-backup-restore-evidence-template.md | YES | 4898 | ca73ea137d1d2bced80814366316067c757d487121c9cf2c91b8762970b3fea4 |
| outputs | outputs/zhongcheng-wenshang-ci-readiness-gate.md | YES | 2422 | 1e18e7368c39088a79df1188f701f4c919391397a5c822aeb9ebf6c0d3ad7f6a |
| outputs | outputs/zhongcheng-wenshang-release-provenance-report.md | YES | 10970 | 3650d073ea3f4e2192e4092fef9e4c0334aab1b9fdf2d21bab56491adb30a38e |
| outputs | outputs/zhongcheng-wenshang-evidence-intake-checklist.md | YES | 12624 | c6c8de078c9f36a5f0ac859012692fa3ed6032f859063caf26e3199b3278015b |
| outputs | outputs/zhongcheng-wenshang-evidence-intake-checklist-gate.md | YES | 2107 | 761f0eff745a91fe92072bbb5dde9df68b447fd299c006f2e0db86e0313c7ee4 |
| outputs | outputs/zhongcheng-wenshang-evidence-intake-status-report.md | YES | 22269 | 754dbb3059ef493e060d22b4014b5a89121b04c994633d283399460db238cdb0 |
| outputs | outputs/zhongcheng-wenshang-accepted-evidence-template-pack.md | YES | 6393 | 3b14e7fd4579a89b47e01b9845c291ebb84abd3dc3ac5702e0a7cddfcc548298 |
| outputs | outputs/zhongcheng-wenshang-accepted-evidence-template-pack-gate.md | YES | 2636 | 4aaafc7242029d14e4d4a712e667184661e46a8b86c841cbbaae9e66f7159bbc |
| outputs | outputs/zhongcheng-wenshang-first-pilot-resource-request.md | YES | 8305 | a34649eccc8f4833e332153e46d53b1c4e8fde14ea21aa5a3247fd36cc32c1f9 |
| outputs | outputs/zhongcheng-wenshang-first-pilot-resource-request-gate.md | YES | 1520 | fdea236ec9b634f3b3c71fd502367d881d175b636be691174efeb531c450c7d4 |
| outputs | outputs/zhongcheng-wenshang-owner-evidence-workbench.md | YES | 10470 | 96d24f4486f6b622105ff19993b641ee61198470b2128c66081d2d0144a36b92 |
| outputs | outputs/zhongcheng-wenshang-owner-evidence-workbench-gate.md | YES | 1676 | 5dc66547510c319dc938f84796e61ca1e4b26b8af106e032e2412d1362b6b2ad |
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
- The backup restore evidence pack gate only proves a structured evidence template exists; it does not prove a real restore drill, backup policy, RTO/RPO acceptance, or data-protection approval.
- The migration rollback runbook gate only proves a migration rollback procedure exists; it does not prove a real migration, restore, production database, or data-protection approval.
- The API trial compose gate only proves a reviewable deployment-shape example exists; it does not prove deployment, PostgreSQL, HTTPS, smoke, or real owner-data readiness.
- The miniapp API contract alignment gate only proves native miniapp wrappers align with the implemented API contract; it does not prove WeChat login, deployment, or pilot readiness.
- The mock fallback boundary gate only proves development mock fallback fails closed outside allowed environments; it does not prove real backend availability.
- The dev login boundary gate only proves development login fails closed outside allowed environments; it does not prove real WeChat login readiness.
- The evidence intake checklist gate only proves the 49-item evidence source table is structurally complete; it does not prove any listed evidence has been submitted or accepted.

