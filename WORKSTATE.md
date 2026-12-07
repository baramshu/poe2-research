# 현재 작업 · 2026-12-07 KST

- 진행: feature/patch-1-0-details, main29156d6 기준. 구현·15검사·실제UI 완료, 커밋/배포 준비. 사용자가 PoE2DB Version_1.0.0을 프로젝트1.0 확정 기준으로 지정. 공개 ‘1.0 공식 기준 · 사용자 지정’, 원출처 텐센트 패치의PoE2DB번역을 유지.
- 조사:18절814최상위li블록 목록·19개 개별DB(충돌2/구버전10/효과미확보7),40패치주제와6충돌기록. S800–811 신규12+기존7개재검수. 새hash8db4287cd5e1c3b17d11cac1fa5cc40e77418212e33ab731cc2c1f99b6f51a91; 전직영문2곳정정. 게시·수정일미확인.
- 실데이터:594항목(기본/공통547·젬링퀄리티만47). gem_index382/tree_nodes124/glossary44/uniques35/ascendancies6/catalog1/db_catalog2. 단계·수치·이름·획득중단·깃발/토템/탄약/수류탄/소환수공통규칙 적용. 새값/was구값·기본/추가퀄리티·레거시 범위 구분. 이름·수치 검색1.0범위·우선출처·중복상세정리.
- 재현: updates/2026-12-07-patch-details.json → apply-update.cjs; updates/2026-12-07-entity-migration.json → apply-entity-migration.cjs. before/after엄격비교·멱등0건검증. 일반check만으로재적용불필요. 19페이지/블록해시 fixture patch-details-2026-12-07.json.
- 속성:1.0부분JSON13개패치명시값(요구레벨null·kindPATCH·사이트ID·전체티어아님), updates/2026-12-07-mod-patch-values.json.0.5MCP2585개/533257bytes/sha60852a03e93bb3b72d961c40997f7a4a8cbcf28abfd5de0542a3b3fc8ddd2e37 보존.
- 구조:5153트리 원본의좌표·연결·해시·아이콘 보존,효과만명시범위갱신. 신규좌표/미기재대체값/재배변형은추정안함. source/search 원본7521개 유지. 버전·미기재로이전효과와동일그룹합치지않음.
- 검증: check15종·stage-release 통과. 594영수증외불변필드복원해과거기준해시검증. 재적용0건. 실제1280/390가로넘침없음·콘솔오류없음,release필터/이전Shockburst Rounds→Galvanic Rounds/Stormblast267–632/Forced Outcome50/조련새효과/40주제·공식8·Excise2/숨긴P1030링크조건복구/속성생명력225–250·미기재레벨제외·0.5전환2585·리셋 확인. viewport해제.
- 기록: docs/PATCH_1_0_REVIEW.md가현재방법·범위원본. PROJECT_STATE/HANDOFF/CHANGELOG/ROADMAP/기제기록/AGENTS 갱신. 원시artifacts/patch-1.0 및임시매핑도구는무시·비공개.
- 남음: 선택gitadd/커밋/push→PR/원격CI→병합/Pages/공개UI→종료기록. preview26931 http://127.0.0.1:4173 종료필요. CUA local=탭11,iab2;탭1은오류로재사용금지. 새버전JSON추가후preview재시작해야함.
- 후속조사: 원문내부모순(타락한피소모비율/SunderedArmour/치명타약화구값/Excise추가와획득불가/Fidelio중복/Quatl저항구신동일), 신규전체트리·전체속성티어·기반피해·재배변형·게임/PoB실측. 기준채택과자체실측을혼동하지않음.
- 이전완료: PR#10공식14범위, PR#9스타터4가이드18구간. 액트 docs/ACT_ANALYSIS.md,속성 docs/MOD_SEARCH.md,Superdesign .superdesign/resume.json.
