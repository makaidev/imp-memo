# QOM (Quick Ontology Memo)

Version 0.1 Draft

---

# 1. 소개

QOM(Quick Ontology Memo)은 인간의 빠른 메모를 온톨로지 데이터로 변환하기 위한 경량 문법이다.

QOM의 목표는 다음과 같다.

* 생각을 잃지 않는다.
* 입력 비용을 최소화한다.
* AI가 구조를 복원할 수 있도록 한다.
* 온톨로지 구축을 전문가의 영역에서 일반 사용자의 영역으로 확장한다.

철학:

기록은 인간이 한다.

구조화는 AI가 한다.

---

# 2. 기본 규칙

## 2.1 줄 단위 문법

QOM은 줄(Line)을 기본 단위로 한다.

각 줄은 하나의 의미를 가진다.

예시

@FlyingArms
// AR 좀비 생존 FPS
?? 리텐션이 낮은 이유

---

# 3. 엔티티(Entity)

기호

@

설명

개체를 의미한다.

예시

@FlyingArms
@Unity
@Zombie

권장 규칙

* 공백 대신 CamelCase 또는 SnakeCase 사용
* 가능한 한 고유명사 사용

---

# 4. 타입(Type)

기호

@@

설명

엔티티의 유형을 정의한다.

예시

@@Game
@@Project
@@Person
@@Company
@@Item

---

# 5. 관계(Relation)

기호

--

설명

두 엔티티 사이의 관계를 표현한다.

예시

@FlyingArms --uses--> @Unity

@Player --kills--> @Zombie

형식

@Source --relation--> @Target

---

# 6. 설명(Note)

기호

//

설명

자유 서술형 메모

예시

// AR 기반 좀비 생존 FPS

// 출시 예정

---

# 7. 속성(Property)

기호

:

설명

개체의 속성을 정의한다.

예시

genre: FPS
platform: Mobile
price: Free

형식

key: value

---

# 8. 중요(Important)

기호

!!

설명

중요한 항목

예시

!! 수익모델 검토

!! 서버 비용 확인

---

# 9. 질문(Question)

기호

??

설명

미해결 의문

예시

?? DAU 감소 원인

?? 왜 이 기능을 사용하는가

---

# 10. 결정(Decision)

기호

::

설명

확정된 의사결정

예시

:: Unity 사용 결정

:: 무료 플레이 정책 채택

---

# 11. 작업(Task)

기호

>

설명

수행해야 할 작업

예시

> 경쟁작 조사

> BM 설계

---

# 12. 완료(Done)

기호

> >

설명

완료된 작업

예시

> > 경쟁작 조사 완료

> > 배포 완료

---

# 13. 태그(Tag)

기호

#

설명

검색 및 분류용 태그

예시

#fps
#zombie
#mobile

---

# 14. AI 추론(Relation Inference)

기호

~~

설명

AI가 생성한 관계

예시

~~ @FlyingArms --depends_on--> @Unity

규칙

인간이 작성한 내용과 구분되어야 한다.

---

# 15. 예시 문서

@FlyingArms
@@Game

// AR 좀비 생존 FPS

genre: Mobile FPS

#zombie
#survival

?? 리텐션 감소 원인

!! BM 검토 필요

> 경쟁작 조사

@FlyingArms --uses--> @Unity

:: Unity 사용 확정

---

# 16. JSON 변환 예시

입력

@FlyingArms
@@Game

genre: FPS

@FlyingArms --uses--> @Unity

출력

{
"entity": "FlyingArms",
"type": "Game",
"properties": {
"genre": "FPS"
},
"relations": [
{
"type": "uses",
"target": "Unity"
}
]
}

---

# 17. 설계 원칙

1. 타이핑 수를 최소화한다.
2. 인간이 기억할 수 있어야 한다.
3. AI가 해석할 수 있어야 한다.
4. Markdown과 충돌을 최소화한다.
5. 텍스트 파일만으로 저장 가능해야 한다.

---

Copyright (C) QOM Specification Project

Quick Ontology Memo v0.1 Draft
