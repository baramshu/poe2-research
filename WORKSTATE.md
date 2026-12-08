# 현재 작업 · 2026-12-09 KST

- 배포 완료: PR#22, 구현bc4dc7f/병합db92369, main 동기화. 공식 post/683 재수집 해시4a48608b…10c61 동일. 사용자 요청한 스킬·보조·고유 통합검색 갱신 및 패치·공개 정보 탭을 직업·어센던시 바로 뒤로 이동. Superdesign 금지.
- official_search: 공식 스킬/보조/고유·아이템 변경, 신규직업 스킬, 관련 버그수정1,244문단/986묶음. 785색인 연결(복수 수집본 포함), 신규132/공통규칙300. 원문·기존594이관·0.5원장·전직465·206키워드·관련빌드 보존. 전체 효과표 미기재는 추정 안 함.
- 재현: node research/poe2-1.0/official-search.cjs → node scripts/run.cjs check. data.json.official_search와 official-search.cjs/tests, effect-view/discovery/search-details. docs/CURRENT_EFFECTS.md 참조. 원시 capture는 비공개.
- 정확성: 명시 제목/수동 철자/구명칭-새명칭 연결, 등급별 분리, 공통 언급은 관련 이력에만 연결. Blind I의 잠정 Ambush와 실제 Ambush Support를 구분(공식 Surprise Attack/Find Weakness). 조련 제거된 다중지대 문구 제거, 용골쓸기/약점찾기 현재 한글 교정. 신규이미지에0.5상태를 붙이지 않음. 구수집본은 상세로 보존.
- 검증: 검사24종 PASS, diff-check PASS. 기존23검사의 고정 색인수/범위 기대를 실제 추가분에 맞추고 과거 이관 검사에는 역사 입력을 명시. 공식문단 전체·중복·ID/등급·재명명충돌·미공개수치·원장불변·탭순서 회귀 추가.
- 실제UI 로컬PC/390px: 폭풍볼트267–632/단계11·한영이력/원문O0880 이동, 조련25–50확률·구효과제거·관련빌드, 용골쓸기1–2충전/50감소와구수집본, 재명명구별, Aegis미기재/1.0아이콘상태, 화염관통획득불가, 빈결과/초기화, 새탭순서·클릭. 가로넘침없음/콘솔오류0. 물리iPhone/Safari 미수행. viewport복구/preview종료.
- 원격: PR CI48099844036/병합CI48100090056/Pages48100087716 모두success. 공개PC 폭풍볼트267–632/단계11·관련빌드 확인,390px Aegis미기재/1.0이미지상태·새탭순서/클릭·넘침없음/콘솔오류0. 공개탭5 deliverable. URL https://baramshu.github.io/poe2-research/?v=20261209-search-bc4dc7f#pane-summary .
- 다음: 새 공식 패치나 최신 DB가 오면 docs/OFFICIAL_PATCH_NOTES.md 절차로 원문ID를 보존하고 official-search 재생성→검사24종→PC/모바일→배포. 새 사용자 작업 없으면 과거이관/조사 재실행 불필요.
- 미완료: 전체 젬레벨별 최종표·신규고유 미공개속성·게임/PoB실측·Master-at-Arms개별노드·공식1.0전체treeexport. 과거17미대응조항을 공식확정으로 옮기지 않음. 메타데이터/부분수치는 범위표시.
- 이전PR21 패치읽기(33a197b/99be71d),PR20 모바일트리밀림/신규전직배치 보존. 재개시 과거이관 재실행 불필요.
- 조사만 완료: 쉐도우 일반패시브 후보15개/원출처5묶음은 research/poe2-1.0/captures/shadow-start-2026-12-07.research.json에만 보관. 사용자 지시로 미적용. 프레임/정확배치·연결·비용·공식1.0 대조 대기. ASC01/ASC02에 합치지 않음.
