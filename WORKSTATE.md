# 현재 작업 · 2026-12-07 KST

- 목적: 공식 정보를 최대한 확보해1.0 패치의 근거와 한국어 명칭을 정정. feature/official-1-0-review, main e077f17 기준. 배포 준비 중.
- 공식: GGG 소개5모듈48본문키/실제 템플릿·한국어 문자열 대조, 공식 출처 S791–S799 추가·한국어5공지 재확인.14확인범위. 최신 공식 트리 공개 커밋bd87e6512c92b868542eddfb1ba4ea8b6dc2da36은0.5.5.
- 화면:18패치주제 중8공식범위 일부/10번역만, 근거 필터·문장별 배지·한계·출처. 타락한 피의 상시2배 오독, 콘솔 협동/PC 혼용, Mac170GB/다운로드 용량 혼용 방지.
- 정정: 용어7개와 전직4개 명칭 메타데이터. 나이트·마스터 앳 암즈·준비/핏빛/모래 태세 공식명 적용, 구번역 검색 별칭 보존. 상세 효과 확인일과 명칭 확인일 분리. 기존 효과/이미지/0.5JSON 보존검사 통과.
- 자료: docs/PATCH_1_0_REVIEW.md, official_review, fixtures/official-release-1.0.json 및 official-corrections-2026-12-07.json. 선택 수집 scripts/collect-official-release.cjs; 원시artifacts는 무시·비공개.
- 검증: node scripts/run.cjs check13종 통과·stage-release 완료. 실제1280/390px, 공식8/18·번역10/18·교집합빈결과·초기화·공식 세부범위·기사→나이트 별칭, 콘솔검색1건, 가로넘침없음·콘솔오류없음. viewport해제.
- 미완료: 국제판 전체 밸런스 원문·텐센트 중국어 원문 직접 대조, 최종1.0 개별 데이터 이관·게임/PoB 재현. 이번 공식 소개로 번역 수치 전체를 확정하지 않음. 사용자에게 원문 링크 선택 질문 중이나 별도 답변 없이 진행 가능한 범위 완료.
- 다음: 커밋/push→PR→CI→병합→Pages와 공개UI 확인→이 파일 최종화. preview72803 http://127.0.0.1:4173 종료 필요.
- 이전완료: PR#9 텐센트 번역17주제·스타터4가이드18구간. 액트 docs/ACT_ANALYSIS.md, 속성 docs/MOD_SEARCH.md, Superdesign .superdesign/resume.json.
