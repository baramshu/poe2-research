# 작업 재개·검증·배포

## 재개

1. `WORKSTATE.md`만 읽고 현재 브랜치·미완료·다음 명령을 확인한다.
2. `git status --short`, `git log -5 --oneline`, `git remote -v`로 기록과 실제 상태를 비교한다.
3. 구조가 필요할 때 `PROJECT_STATE.md`; 원장 전체 대신 필요한 ID·필드만 파싱한다. 과거 세션 문서 전체를 재독하지 않는다.

## 일반 변경

```sh
node scripts/run.cjs check
node scripts/run.cjs preview
```

`check`는 렌더 → 출처 범위/검색/태그/트리/전직/구조/이미지/동일 효과 병합/속성 검색/액트 분석/현재 효과 등 22개 검사 → 공개 패키징이다. 실패 시 파일명과 오류만 출력한다. 전체 결과 JSON은 연구 폴더의 무시된 생성물로 남는다. 외부 서비스·로컬 PoB 없이 실행되어야 한다. 이미지 재조사는 `IMAGE_AUDIT.md`, 버전별 속성 수집은 `MOD_SEARCH.md`의 절차를 확인한다.

실제 브라우저에서 `http://127.0.0.1:4173`을 연다. 기본 탐색, 한영 검색·태그 AND/OR·초기화·빈 결과·페이지 이동, 클래스 선택·공식/프리뷰 노드 클릭·확대·드래그·키보드, 출처 앵커와 두 독립 HTML을 확인한다. 데스크톱과 좁은 화면을 각각 기록한다. 자동 DOM 검사를 화면 검수로 적지 않는다.

서버가 연결되지 않으면 실행 세션·포트부터 확인한다. file URL 접근 차단·이미지 로딩 실패는 별도 기록하고 검수 완료로 처리하지 않는다. 서버는 공개 HTML 세 개와 패키지에 등록된 속성 JSON만 제공하며 소스·원장을 HTTP로 제공하지 않는다.

## 배포

1. 검사와 화면 검수 통과 후 `node scripts/run.cjs stage-release`로 패키지 해시를 검증하고 루트 HTML 3개와 등록된 속성 JSON에 반영한다.
2. `git diff --stat`와 원장·소스의 필요한 범위를 검토한다. 원시 captures·개인 파일이 포함되지 않았는지 선택한 파일 목록으로 확인한다.
3. 작업 브랜치를 push한다. main 반영 전에 원격 HEAD·기존 PR 상태·CI를 다시 확인한다. 닫힌 PR #1은 이전 생성본이며 PR #2로 대체되었다.
4. 사용자의 배포 승인 범위에서 main에 반영한다. 현재 설정은 main/root 기반 Pages다. Pages 빌드 성공과 공개 URL의 변경 기능을 확인한 뒤 완료로 기록한다.
5. 실패 시 main을 덮어쓰거나 force-push하지 않는다. 실패 원인·마지막 정상 커밋·미완료를 `WORKSTATE.md`에 기록한다. 되돌리기는 검증한 revert 커밋으로 한다.

자동 소스 검사 CI는 화면 검수나 배포를 대신하지 않는다. 일반 작업은 과거 데이터 이관 스크립트를 실행할 필요가 없다.

## 세션 종료 기록

`WORKSTATE.md`는 날짜(KST), 목적, 실제 변경, 실행 검사와 결과, 화면 검수 범위, 브랜치/원격/배포 상태, 미완료와 다음 실행 순서만 남긴다. Git SHA는 원격 응답/실제 명령 결과로 확인한 값만 쓴다. 문서 간 사실을 반복하지 않고 해당 문서로 연결한다.

## 1.0 기준 이관 재적용

일반 check 전에 원장을 수동 초기화할 필요가 없다. 새 체크아웃에서 연구 패치를 재현할 때는 `node research/poe2-1.0/apply-update.cjs updates/2026-12-07-patch-details.json` → `node research/poe2-1.0/apply-entity-migration.cjs updates/2026-12-07-entity-migration.json` 순서다. 별도 `updates/2026-12-07-mod-patch-values.json`은1.0 부분 속성 데이터의 영수증이며 현재 원장에 등록되어 있다. 이관 이후 항목을 수정했다면 before/after 검증 실패를 무시하거나 전체 기준을 다시 만들지 말고 새 승인 패치를 작성한다. 새 버전 JSON 추가 후 preview 서버를 다시 시작해야 자산 허용 목록이 갱신된다.

전직 갱신: [ASCENDANCIES_1_0.md](ASCENDANCIES_1_0.md). 공식 이미지와 변경 절은 1.0, 기존 그래프 구조는0.5.5로 분리한다.

## 현재 효과와 패치 이력

공식 영문 post/683을 항목별 대조했다. [OFFICIAL_PATCH_NOTES.md](OFFICIAL_PATCH_NOTES.md)의 다음 패치 수집·번역·등록 절차와 [CURRENT_EFFECTS.md](CURRENT_EFFECTS.md)의 효과 구성→일반 검사 절차를 사용한다. 과거 이관 영수증을 수정하거나 과거 공식 라벨을 현재 화면에 복구하지 않는다.
