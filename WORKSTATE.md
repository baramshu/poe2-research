# 현재 작업 · 2026-12-07 KST

- 완료: 사용자 지정PoE2DB1.0 기준의 실제 항목 이관·상세 패치 확장. main, PR#11 병합4d33755, 기능13df65e. 공개 https://baramshu.github.io/poe2-research/#patch-review
- 기준: PoE2DB Version_1.0.0을 ‘1.0 공식 기준 · 사용자 지정’으로 채택. 원출처는 텐센트 패치의PoE2DB번역이며 GGG국제판전문 직접대조로표기하지않음. 게시·수정일미확인 유지.
- 조사:18절814최상위li블록 목록·19개 개별DB(충돌2/구버전10/효과미확보7),40패치주제·6충돌기록. S800–811 신규12+기존7개재검수. 새hash8db4287cd5e1c3b17d11cac1fa5cc40e77418212e33ab731cc2c1f99b6f51a91. 전직영문두곳공식표기로정정됨.
- 이관:594항목(기본/공통547·젬링퀄리티만47). 젬382/트리노드124/용어44/고유35/전직6/catalog1/DB2. 단계·수치·이름·획득중단·깃발/토템/탄약/수류탄/소환수공통규칙 반영. 바뀐이름별칭·1.0자료필터·우선출처·한국어핵심요약 제공.
- 원장재현: updates/2026-12-07-patch-details.json → apply-update.cjs; updates/2026-12-07-entity-migration.json → apply-entity-migration.cjs. before/after엄격검사,재적용0건. 현재일반check만실행하면되며대용량영수증전체출력금지. 상세 docs/PATCH_1_0_REVIEW.md.
- 속성:1.0부분JSON13값(요구레벨null/kindPATCH/사이트용ID,전체티어아님), 영수증 updates/2026-12-07-mod-patch-values.json.0.5MCP2585개/533257bytes/sha60852a03e93bb3b72d961c40997f7a4a8cbcf28abfd5de0542a3b3fc8ddd2e37 보존.0.5자동대체없음.
- 구조:5153트리원본의좌표·연결·해시·아이콘보존. 효과버전과0.5.5구조구분. 검색원본7521보존. 미기재대체효과·버전다른효과는기존동일효과그룹과병합안함.
- 검증: check15종·stage-release 통과, 승인594영수증외과거기준해시보존. 멱등0건. 실제1280/390넘침/콘솔오류없음; 이전명Shockburst Rounds→Galvanic Rounds,Stormblast267–632,Forced Outcome50,조련25–50,40주제/공식8/Excise2/숨긴P1030링크필터복구,1.0생명력225–250/미기재레벨제외/0.5전환2585/초기화. viewport해제.
- 배포: push CI47818576618/PR CI47818628360/main CI47818769455/Pages47818768440 성공. 공개40주제·594적용표시·조련새한국어요약·1.0부분JSON13·225–250·콘솔오류없음 확인. 구현·배포 미완료없음.
- 문서: AGENTS/PROJECT_STATE/HANDOFF/CHANGELOG/ROADMAP/MOD_SEARCH/기제기록 갱신. 원시artifacts/patch-1.0과임시매핑도구는무시·비공개. 대형원장/생성HTML을전체재독하지말것.
- 다음조사: 원문모순(타락한피소모비율/SunderedArmour/치명타약화구값/Excise추가와획득불가/Fidelio중복/Quatl저항동일), 전체하위티어·기반피해·신규트리좌표·재배변형·게임/PoB실측. 미기재값추정금지. 자료기준채택과자체실측분리. 자동주기없음.
- 이전: PR#10공식14범위,PR#9스타터4가이드18구간. 액트 docs/ACT_ANALYSIS.md,Superdesign .superdesign/resume.json.
- preview26931 종료처리. 최종공개CUA 탭11/iab2. 탭1은오류라재사용금지. 새JSON추가후preview재시작필요. 종료기록후속커밋은 git log -1 --oneline 확인.
