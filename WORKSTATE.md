# 현재 작업 · 2026-12-07 KST

- 목적: Shadow 영상/가이드 기반 액트 전략과 후속 전직별 자료 구조. feature/act-analysis, 배포 진행 중.
- 구현: 액트 분석 12번째 탭. ACT001 공통 Shadow 계획 네 레벨 구간, 네 전투 상황, 보조/장비, 영상 시간·원문·스킬 상세 링크.
- 탐색: 직업/전직/공통 포함/액트/종류/버전/한영 검색. 전직 공통을 특정 전직 실측으로 표시하지 않음. 자료 없는 전직은 빈 결과.
- 조사: S785 영상 전체 자동 전사/샘플 프레임, S786 12/7 최신 가이드 네 변형. 사용자 URL Lv52+/Set1. 일식 자동 전환이 아니라 독 유지가 기본. DB S617/628/629/630 상단 신규 문구만 재확인.
- 한계: 출시 전 계획. 자체 게임/PoB 계산 없음. 원본 ZiggyD 전체·고정/전체 댓글·최종1.0 트리/보상·Act5/6 실전은 후속. PoB/MCP 버전별 수치 신뢰 원칙 유지.
- 검증: node scripts/run.cjs check 11종 통과, stage-release 해시 일치. 기존 원장 변경은 새 act_guides/출처4개 재확인+2개추가/이력뿐; 기존 효과·이미지·트리 보존검사 통과.
- 실제 브라우저:1280/390px, 전직 공통/제외/다른 직업0건, Act1 두구간/Act5 한구간, 한영/빈검색/초기화, 스킬상세·시간URL, 단계직접링크·키보드탭. 콘솔오류없음, 기존Contagion1건. viewport해제.
- 추가 수집·스키마 docs/ACT_ANALYSIS.md. 기제 C10 research/mechanics-study/SHADOW_ACT.md. 원시 전사는 artifacts/act-analysis(무시)이며 공개전송하지 않음.
- 남음: 작업커밋/원격CI/PR/main병합/Pages/공개화면 확인 후 이 파일에 실제 결과 기록. preview37261 실행중.
- 다음: git diff --stat → commit/push → CI/PR병합 → Pages → 공개 #pane-acts 확인 → 종료기록.
- 이전 버전별 속성 검색 docs/MOD_SEARCH.md, PoB/MCP검토 docs/MCP_REVIEW.md. 0.5 JSON 2585개 해시 유지. Superdesign .superdesign/resume.json 재사용.
