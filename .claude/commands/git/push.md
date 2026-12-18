---
description: 현재 commit된 상태를 지정한 GitHub 레포지토리에 push합니다.
argument-hint: <레포지토리 URL 또는 remote 이름>
---

# 현재 commit push하기

현재 commit된 상태를 git `$ARGUMENTS` repository에 push해 줘.

## 순서

1. `git status`로 commit하지 않은 변경 사항이 있는지 확인하고, 있으면 push 전에 알려 준다.
2. `$ARGUMENTS`이 URL이면 `git remote -v`에서 같은 주소의 remote를 찾고, 없으면 `origin`으로 추가한다.
3. `$ARGUMENTS`이 remote 이름이면 그 remote를 사용한다.
4. 현재 브랜치를 `git push -u <remote> <브랜치>`로 push한다.
5. push한 브랜치와 마지막 commit을 알려 준다.

## 지킬 것

- `$ARGUMENTS`을 받지 못했으면 `origin`이 있을 때 `origin`에 push하고, 없으면 먼저 물어본다.
- 원격에 내 쪽에 없는 commit이 있어서 push가 거부되면 `--force`로 덮어쓰지 말고 먼저 알려 준다.
- 인증이 필요하면 브라우저 로그인 또는 `! gh auth login` 실행을 안내한다.
- 응답은 한국어로 한다.
