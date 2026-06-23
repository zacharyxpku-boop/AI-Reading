# 中成文商书院工程迁移说明

当前 `domain`、`repositories`、`mockRepository`、`services`、`validation`、`analytics`、`attribution` 目录是 Phase 3 的工程底座。

## 已完成

- `App.tsx` 已从旧 hash-route 单体页面改为 service/repository 驱动的 MVP 壳。
- `MvpActionsService` 承接关键业务动作：
  - `completeLearning`
  - `createShareLink`
  - `registerActivity`
  - `checkInActivity`
  - `submitCourseLead`
  - `recordConversion`
  - `submitOrganizerApplication`
  - `reviewOrganizerApplication`
  - `calculatePmfMetrics`
- `LocalStorageMvpRepository` 明确只是 mock repository。
- `createReactStateMvpRepository` 让当前 React H5 原型通过 repository/service 改状态。
- 表单校验、归因事件、PMF 指标已拆成独立模块。

## 当前边界

- 这仍然不是微信小程序。
- 这仍然没有真实后端、真实登录、真实权限和真实数据库。
- `localStorage` 仍然只是 mock repository，不能用于真实试点运营。
- 页面已经走 service，但仍未拆成完整 `pages/user`、`pages/admin` 业务页面文件。
- 管理后台仍是 MVP 壳，不是日常运营可长期使用的后台。

## 下一步

1. 把用户端和运营端页面拆到 `pages/user` 和 `pages/admin`。
2. 新增 API repository 占位实现，并把 mock repository 与 API repository 接口对齐。
3. 建立 Playwright 关键路径测试作为 Phase 4 试点能力验收。
4. 初始化 Taro 或原生小程序工程前，先确认微信主体、类目、登录和域名资源。

