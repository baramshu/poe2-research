# 현재 작업 · 2026-12-08 KST

- 진행: 신규 직업·전체 기존 전직1.0 반영 구현/검증 완료, feature/ascendancy-1-0-review. commit/push/PR/CI/Pages 진행 중. 원격 main de84a49 확인.
- 사용자 추가 지시: Superdesign 플러그인·CLI 사용 금지. AGENTS.md에 기록. 기존 UI 코드에서 직접 유지보수.
- 공식 post/683 당일 수정본1823블록/1757본문, 추가26·수정6. 기존1797개 문단 ID·332대응표 보존, 이전 본문과 이미지 영수증 fixtures. 수정시각 미제공, 확인시각 별도.
- 신규4전직 소개, Assassin9/Infiltrator8/Knight7 공식 주요 노드와 부여 스킬·PNG6장. Knight 소형7은 이전 전사로 보존. Master-at-Arms 개별 노드 미확보. GGG export는0.5.5 bd87e651... 그대로.
- 전체27전직 조회, 기존19전직171문단+택티션 수정1+공통1, 젬링78품질을 부모로 묶음. 전직 변경 원문/숫자/조건 직접 대조. 현재 기재효과와 접힌 한글·원문·색상 이력 분리.
- 검색에도 신규24노드 공식표기·공개 이미지·영문·추가조건·부여스킬 반영. 검색7531원본, 트리5153/전직431·효과594·관련13자료/54ID·제작자20명 유지. 외부검색/인쇄 버튼 재도입 없음.
- 검증: check21종 통과, 수동대조 assertion 단독 추가 통과. PC/390px27전직·이미지/노드·부여스킬·젬링→원문·통합검색·빈결과·페이지·0.5확대/키보드/실제드래그 확인. 콘솔오류 없음. stage-release 실행, 루트HTML3개 갱신. diff --check 통과.
- 문서: docs/ASCENDANCIES_1_0.md, docs/OFFICIAL_PATCH_NOTES.md, PROJECT_STATE/ROADMAP/CHANGELOG/HANDOFF 갱신.
- 다음: 선택 파일 commit→push→PR/CI→merge→Pages 성공→공개 PC/모바일 검수→WORKSTATE 최종 덮어쓰기. preview session26205(4173) 종료 필요.
- 미확보: 공식1.0 최종 트리/연결/비용, Master 개별 효과, 전체 젬레벨 수치·게임/PoB 재현. 상세 docs/ASCENDANCIES_1_0.md.
- artifacts/ascendancy-1.0-2026-12-08/ 원시 수집·판독JPG·실행보조는 ignored·업로드 금지. 공개 업데이트 updates/2026-12-08-ascendancies.json.

- 조사만 완료: 쉐도우 시작부/주변 일반 패시브 후보15개·원출처5묶음. `research/poe2-1.0/captures/shadow-start-2026-12-07.research.json`에 효과·링크·영상시각·직업탭 배치 초안 저장(비공개 수집본). 사용자 지시로 패치/원장/HTML/배포 미적용, data.json·report.html 조사 전후 SHA 동일. JSON 구조 검사 통과. 원영상 프레임·정확한 위치/연결/비용·공식1.0 대조 미완료. 후속은 이 파일부터 읽고 잠정 일반 패시브 블록으로 검토; ASC01/ASC02 전직 패시브에 합치지 않음.
