# LLM 없는 poe2-mcp 검증 재현

앱 빌드·CI에 포함되지 않는 선택적 외부 도구 검증이다. 결과 요약은 `2026-12-07-summary.json`, 해석은 `docs/MCP_INTEGRATION.md`를 참조한다. 상대 경로는 저장소 루트 기준이다.

1. 별도 Python 3.12 환경을 준비한다. 이번에는 공식 python.org의 3.12.10 휴대용 배포를 `artifacts/poe2-mcp-review/python/`에만 풀었다. 시스템 Python·MCP 클라이언트 설정은 바꾸지 않았다.
2. 외부 저장소를 `artifacts/poe2-mcp-review/vendor`에 복제하고 커밋 `6987cbdbd78de6bfc322e8f9eb5d6a0875a9bde9`를 체크아웃한다. sparse checkout이면 `src`, `tests`, `data/game`, `pob_addon` 및 루트 data 파일을 포함한다. 외부 저장소 코드·데이터를 우리 공개 원장에 복사하지 않는다.
3. 외부 `pyproject.toml`의 dependencies와 pytest/pytest-asyncio/pytest-mock를 그 Python 환경에만 설치한다. API 키는 필요 없다. 의존성에 anthropic 패키지는 있지만 모델 호출과 별개다.
4. 아래 명령에서 `python`을 준비한 실행기의 경로로 대체한다.

```powershell
python scripts/mcp-review/smoke.py artifacts/poe2-mcp-review
node scripts/mcp-review/compare-tree.cjs artifacts/poe2-mcp-review
```

자식 프로세스는 환경 변수를 제한하고 AI·거래·자동 데이터/코드 갱신을 끈다. 자식의 IPv4/IPv6 연결도 막는다. 실제 PoB·게임·거래 API는 호출하지 않는다. `smoke-results.json`과 `server.log`는 무시된 검증 폴더에 저장된다. `isError=false`만으로 내용의 성공·정확성을 판정하지 않는다.

트리 대조 명령은 공식 원장에 쓰지 않고 `tree-review.json`에 전체 결과를 저장하며 콘솔에는 개수만 출력한다. 반복 검수는 출처 커밋/데이터 해시가 바뀐 대상만 실행하고, 큰 JSON 전체 대신 변경 ID와 요약만 읽는다.

외부 테스트는 vendor 폴더에서 실행했다(Windows 휴대용 Python은 `sys.path.insert(0,'.')`가 필요할 수 있다).

```text
pytest -q tests/test_pob_import_robustness.py tests/test_pob_export_primary_parse.py tests/test_constraints_and_tool_wiring.py tests/test_spell_dps_calculator.py tests/test_provenance_banner.py
pytest -q tests/test_pob_bridge.py tests/test_inspect_spell_gem_v2.py tests/test_fresh_provider_canonical_support_gems.py tests/test_mod_inline_stat_id.py tests/test_mod_spawn_tags.py -k "not get_available_mods"
```

두 묶음에서 각각 94개·78개 통과. 마지막 4개 get_available_mods 테스트는 초기화 fixture를 포함한 실행이 종료되지 않아 중단 후 제외했다. 제품 버그라고 단정하지 않으며 통과로도 세지 않는다. 해당 도구는 별도 실제 MCP 호출에서 옛 데이터 파일 누락 오류를 재현했다. 브리지 테스트는 임시 가짜 PoB 디렉터리와 모의 TCP 서버만 사용하며 실제 PoB 엔진 정확성 검증은 아니다.
