# 공식 패치 전문 수집·번역·등록

2026-12-08: 공식 홈페이지의 새 커뮤니티 글 [post/683](https://pathofexile2.com/community/post/683) 확인. 기존 포럼만 조사했던 미발견 결론을 정정한다. 공식 홈페이지 앱이 호출하는 공개 GET `/internal-api/community/posts/683`에서 `type=patch_notes`, `locale=en_US`, `author.staff=true`를 검증했다. 게시 2026-12-08 10:14:23 KST, 수정 시각은 제공되지 않았다.

## 화면과 저장 범위

- `data.json.patch_notes.notes[]`: 버전별 공식 영문·비공식 한국어, 문단 ID·깊이·출처·게시/확인 시각·본문 해시. 현재 1.0.0, H2 21절/본문 1,757문단(이미지 첨부 문단6개 포함). 원문 텍스트·공식 첨부 이미지6장 보존; 원본의 모든 서식 재현은 보장하지 않는다.
- `patch-notes.{cjs,js}`: 패치·공개 정보 탭 상단. 한영 대조 기본/한국어/영문, 본문 검색, 의미 단위 묶음·목차, 접기/펼치기, 버전 선택, `#note-patch-683-O0542` 문단 링크. 방문 시 외부 번역·LLM 호출 없음.
- 한국어는 Google Translate 생성 후 PoE2DB 용어 치환. 전체 숫자 토큰 일치 검사와 기존 핵심 교정에 더해 전직 변경172문단·신규 직업 소개8문단을 직접 대조. 나머지는 문단별 검수 상태는 원장에 보존하고 읽기 화면에는 반복 표시하지 않는다. 공식 한국어 번역이나 전문 인력 전수 검수로 소개하지 않는다.
- `fixtures/official-patch-2026-12-08.json`: 이전332조항 중315대응/17미확인. `official-effects.cjs`가 공식 근거를 적용하며 원시0.5/과거 이관 영수증을 수정하지 않는다. 권위553/부분5/번역36은 594개 항목의 **근거 범위**이며 완전한 최종 효과 개수가 아니다. 효과 완성 범위64/478/47/5는 별도다.

## 다음 패치 추가

사용자가 링크를 전달하거나 새 자료를 조사하는 작업에서 명시적으로 실행한다. 자동 주기나 배경 감시를 설정하지 않았다.

1. `node scripts/import-patch-note.cjs https://pathofexile2.com/community/post/<id>` — 공식 직원·영문·패치 유형·버전과 텍스트 무손실 검증 후 무시된 `artifacts/official-patch/<id>.json` 저장. 공식의 API/문서 구조가 달라지면 실패 원인을 먼저 조사한다. 다른 게임/번역 글을 우회 등록하지 않는다.
2. `node scripts/translate-patch-note.cjs artifacts/official-patch/<id>.json` — 공개 본문만 Google Translate로 전송, 인접 캐시에 진행 저장, `<id>.ko.json` 생성. 네트워크 실패 시 캐시를 보존한다. 일반 check와 방문자 페이지에서는 실행되지 않는다.
3. 번역 초안의 숫자/부호/배율/조건·부정문·게임 용어를 원문과 대조한다. 틀린 번역을 교정하고 직접 확인한 문단만 `translation_review`를 `문장·수치 직접 대조`로 바꾼다. 원문 숫자 자체를 바꾸지 않는다. provider·checked_at과 자동 번역 고지를 보존한다.
4. `updates/`의 날짜별 부분 패치로 공식 출처 메타데이터(게시일/수정일/확인일 구분)를 등록한다. `node scripts/register-patch-note.cjs artifacts/official-patch/<id>.ko.json Sxxx` — 번역 누락·숫자 차이·영문 해시·출처 URL을 검사하고 새 버전을 앞에 추가한다. 구 버전을 지우지 않는다. 기존 동일 글의 본문 해시가 바뀌면 자동 덮어쓰기를 막으므로 이전 본문과 대응표를 보존한 후 별도 수정 작업으로 검수한다.
5. 전문 등록과 개별 효과 갱신은 별도다. 새 원문의 변경 대상만 대조해 효과 규칙/근거 대응표를 수정한다. 이전 버전값을 일괄 승격하지 않는다. 현재1.0.0 대응표는 post/683에 고정되어 있다.
6. `node research/poe2-1.0/compile-current-effects.cjs` → `node scripts/run.cjs check` → PC/모바일 실제 언어·검색·빈 결과·초기화·절·문단 링크·버전 선택 확인 → `node scripts/run.cjs stage-release` → PR/CI/Pages 검증. `WORKSTATE.md` 덮어쓰기.

2026-12-08 읽기 개선: 반복 검수 배지·문단 번호를 숨기고 한글 아래 영문을 항상 기본 표시한다. 원문의 같은 고유 아이템과 연속된 동명 스킬 변경은 한 묶음, 본문은 넓은 읽기 폭과 연한 영문으로 대조한다. 상태·번호를 없애기 위해 원장 필드를 삭제하지 않는다. `patch-note-layout.js`와 `patch-note-reading-tests.cjs` 참고.

현재 전문/숫자/수집기 거부 조건/기존 효과 보존 검사는 `official-patch-tests.cjs`. 전문 존재는 게임 판정·PoB·보스 성능 실측을 의미하지 않는다.

## 같은 글의 당일 수정본

12/8 재확인: 본문1797→1823블록, 추가26·수정6. `patch-note-revision.cjs`와 `updates/2026-12-08-ascendancies.json`은 기존1797개 ID를 유지한다. `fixtures/official-patch-revision-2026-12-08.json`에 이전 순서·수정 전6블록·추가ID·영문 SHA·공식 PNG6장 해시를 기록하여 초기 영문 스냅샷을 재구성한다. 기존332개 대응표는 유지하며 Arc/Snap 추가 퀄리티·Herald of the Dreamer를 반영한다. 수정 시각은 API가 제공하지 않아 확인 시각과 구분했다.

2026-12-09 읽기 화면: 고정 목차·변경유형·전후수치·본문/공식이미지 클릭 설명창은 PATCH_READER.md 참고. 현재 검사23종. 참고 사이트의 요약이나 분류를 공식 원장으로 수입하지 않는다.
