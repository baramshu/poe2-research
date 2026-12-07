# 현재 작업 · 2026-12-07 KST

- 완료: main, PR#13 병합18c2536, 구현2814ccd. 현재 효과·접힌 패치 이력 배포 및 공개 검수 완료.
- 최우선 기준 변경: 사용자가 PoE2DB 문서의 공식 기준 지정을 철회했다. 현재 1.0 잠정 자료 · 공식 패치노트 대기. 공식 소개 직접 확인 범위만 보존. 사용자가 전달할 공식 링크와 후속 대조, 자동 주기 없음.
- 원장 effect_review:594개. 기존 효과+변경 조합64, 부분478, 젬링 퀄리티만47, 제거5. 부분을 완전한 최종 효과로 표기하지 않음. 조련 저항·Beidat 보호막 등 잔존 효과 복원. 다른 등급만 언급된33항목은 해당 등급 미확인.
- 표시: 기본은1.0효과, 아래 접힌 패치 언급·구값/신값·주요 수치 굵게. 버프 녹색/▲, 너프 붉은색/▼, 복합 금색/↕, 미판정 회색. 개별 속성 분류이며 빌드 성능 인증 아님.
- 재현: apply-update.cjs updates/2026-12-07-effect-presentation.json → compile-current-effects.cjs → 일반 check. effect-rules.cjs 이름별 검수 규칙, fixtures/patch-history-2026-12-07.json 관련332조항. effect-view.cjs가 원장 변경 없이 화면 변환. 대형 원장/영수증 전체 출력 금지.
- 보존: 과거 entity-migration594 영수증·기존 기준해시·0.5 MCP2585개/533257bytes/sha60852a03e93bb3b72d961c40997f7a4a8cbcf28abfd5de0542a3b3fc8ddd2e37·검색7521개·제작자20명. 과거 영수증의 공식 문자열을 현재 권위로 사용 금지.
- 자동: check17종·stage-release 통과. 재구성 동일성·효과/과거값 분리·잔존 옵션·등급 혼용·HTML escaping·잠정 라벨 검증 추가. Killjoy 요구레벨45 보정 포함 최종 check17종·stage-release 통과.
- UI: 실제1280/390, 조련 잔존효과/너프 붉은색, Arcane Alchemy 버프 녹색, 저격 복합금색·현재484–2337/이력764–3067, Beidat33%+보호막, 전직상세 이력, 독립고유표·Enter펼침·빈결과·초기화·2페이지. 가로넘침/콘솔오류없음. viewport복구. 임시CUA14/iab2.
- 배포: PR CI47838454284/push47838389942/main CI47838619395/Pages47838617996 성공. 공개 조련의 잔존효과·25–50%·접힌 이력/너프·잠정 표기·콘솔오류없음 확인. 공개 https://baramshu.github.io/poe2-research/
- 종료: preview48632 종료. viewport복구, 공개CUA15/iab2. 구현·배포 미완료 없음. 다음은 사용자 공식 링크 전달 후 대조.
- 문서: docs/CURRENT_EFFECTS.md 우선. AGENTS/PROJECT_STATE/ROADMAP/HANDOFF/CHANGELOG 및 과거 기준 문서에 정정 반영. 원시 artifacts/effect-review 비공개.
- 미완료: 공식 전체 패치·전체 단계별 효과표·미기재 대체 패시브·원문 충돌6건·게임/PoB 실측. 추정 금지. 이전 PR#12 국내 제작자7명, PR#11 패치40주제.
