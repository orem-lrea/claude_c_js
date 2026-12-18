---
description: 원격 레포지토리의 최신 내용을 현재 브랜치로 pull합니다.
argument-hint: [remote 이름]
---

# 원격 최신 내용 pull하기

원격 레포지토리의 최신 내용을 현재 브랜치로 pull해 줘.

## 순서

1. `git status`로 commit하지 않은 변경 사항이 있는지 확인한다.
2. 변경 사항이 있으면 pull하지 말고 먼저 알려 준다.
3. `$ARGUMENTS`이 있으면 그 remote에서, 없으면 `origin`에서 현재 브랜치를 `git pull`한다.
4. 새로 받은 commit을 `git log --oneline`으로 보여 준다.

## 지킬 것

- 충돌이 나면 임의로 해결하지 말고 충돌한 파일 목록을 알려 준다.
- `git reset --hard`나 `git stash`처럼 작업 내용을 지우거나 숨기는 명령은 요청 없이 쓰지 않는다.
- 응답은 한국어로 한다.
