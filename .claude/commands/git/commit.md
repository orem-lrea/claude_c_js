---
description: 현재 변경 사항을 받은 메시지로 commit합니다.
argument-hint: <commit 메시지>
---

# 현재 상태 commit하기

현재 상태를 commit해 줘.

commit 메시지:

$ARGUMENTS

## 순서

1. `git status`로 변경된 파일을 확인한다.
2. 변경 사항이 없으면 commit하지 말고 알려 준다.
3. 변경된 파일을 모두 `git add`한다.
4. 위 commit 메시지로 commit한다.
5. `git log --oneline -1`로 만든 commit을 보여 준다.

## 지킬 것

- commit 메시지를 받지 못했으면 변경 내용을 보고 메시지를 제안한 뒤, 확인을 받고 commit한다.
- `.gitignore`에 있는 파일과 `.env`, `settings.local.json`처럼 비밀번호나 개인 설정이 들어 있을 수 있는 파일은 commit하지 않는다.
- commit만 하고 push는 하지 않는다.
- 응답은 한국어로 한다.
