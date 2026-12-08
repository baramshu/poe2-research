# 현재 작업 · 2026-12-08 KST

- 완료: 신규 직업·전체 기존 전직1.0 반영. PR#18 병합2274164, 기능d46d447. Source checks·Pages 성공, 공개PC/390px 검수 완료. main 동기화. 로컬 preview 종료.
- 사용자 지시: Superdesign 플러그인·CLI 사용 금지(AGENTS.md). 기존 승인된 UI를 저장소 코드에서 직접 유지보수.
- 공개: https://baramshu.github.io/poe2-research/?v=20261208-asc-d46d447#pane-classes
- 신규4전직 소개, Assassin9/Infiltrator8/Knight7 공식 주요 노드·부여 스킬·GGG이미지6장. Knight 소형7은 이전 전사 보존, Master-at-Arms는 공식 소개만/개별 효과 미확보.
- 전체27전직 조회, 기존19전직171문단+택티션 수정1+공통1 직접 대조. 젬링78개 추가 퀄리티를 부모로 묶음. 현재 기재효과 아래 접힌 한글·영문·원문 링크·검토된 버프/너프 색상.
- 공식 post/683 당일 수정1823블록/1757본문(추가26·수정6). 기존1797앵커·332대응표와 초기 영문 재구성 영수증 보존. 이미지6장 해시·출처 S825–830.
- 검색7531원본(신규10), 신규24노드 공식 표기·원본 이미지·영문·추가조건·부여스킬 상세. 기존 트리5153/전직431·효과594·관련13자료/54ID·제작자20명·외부검색 제거 유지.
- 검증: 전체21종 통과+전직 전체 수동대조 assertion 통과. PC/390px 27선택·6이미지/노드·부여스킬·신규전령·젬링→원문·검색/초기화/빈결과/페이지·0.5.5 확대/키보드/실제드래그 확인. 공개 사이트도 신규/기존 전직·부여스킬·모바일·미공개 범위 확인, 콘솔오류 없음.
- 문서/구조: docs/ASCENDANCIES_1_0.md, docs/OFFICIAL_PATCH_NOTES.md. 원장 ascendancies/passives/preview_sheets/ascendancy_release, 변경 목록 ascendancy-release.cjs, 부분 갱신 updates/2026-12-08-ascendancies.json. 재개 명령 node scripts/run.cjs check.
- 미확보/다음: GGG export는0.5.5 bd87e651... 유지. 공식1.0 최종 트리/연결/비용·Master 개별 효과·전체레벨 수치 확보 시 별도 검수. 게임/PoB 재현 미실시. 추정 효과를 확정으로 채우지 않음.
- artifacts/ascendancy-1.0-2026-12-08/ 원시 수집·판독JPG·실행보조는 ignored. 공개 fixtures에는 원문/이미지/기존4전직 수정 전 영수증만 유지.

- 조사만 완료: 쉐도우 시작부/주변 일반 패시브 후보15개·원출처5묶음. `research/poe2-1.0/captures/shadow-start-2026-12-07.research.json`에 효과·링크·영상시각·직업탭 배치 초안 저장(비공개 수집본). 사용자 지시로 패치/원장/HTML/배포 미적용, data.json·report.html 조사 전후 SHA 동일. JSON 구조 검사 통과. 원영상 프레임·정확한 위치/연결/비용·공식1.0 대조 미완료. 후속은 이 파일부터 읽고 잠정 일반 패시브 블록으로 검토; ASC01/ASC02 전직 패시브에 합치지 않음.
