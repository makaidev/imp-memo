# MEMO TERMINAL UI DESIGN GUIDELINE v1.0

## 디자인 목표

본 애플리케이션은 다음 두 가지를 결합한다.

* Visual Reference : Windows Command Prompt / Windows Terminal
* UX Reference : Apple Notes

목표는 "터미널처럼 보이지만 사용성은 현대 메모 앱"인 인터페이스를 구현하는 것이다.

사용자는 개발자 도구를 사용하는 듯한 몰입감을 느끼면서도 Apple Notes 수준의 직관적인 메모 경험을 제공받아야 한다.

---

# DESIGN PRINCIPLE

## 핵심 컨셉

Terminal First

Text First

Distraction Free

Information Dense

Fast Navigation

모든 UI는 텍스트 중심으로 설계한다.

아이콘보다 텍스트를 우선한다.

장식보다 정보 전달을 우선한다.

---

# VISUAL STYLE

## UI 스타일

Windows Terminal 스타일을 기본으로 한다.

### 허용

* Flat Design
* Monospace Typography
* Solid Color
* Thin Divider
* Minimal Icon
* Slide Panel
* Keyboard Friendly Layout

### 금지

* Rounded Corner
* Glassmorphism
* Gradient
* Material Design
* Neumorphism
* Drop Shadow
* Floating Card
* Excessive Animation

---

# COLOR PALETTE

## Primary Background

Background

#0C0C0C

Terminal Black

---

## Text

Primary Text

#CCCCCC

Secondary Text

#808080

Muted Text

#666666

---

## Accent

Terminal Blue

#3A96DD

Used For

* Active Folder
* Selected Menu
* Hyperlink
* Focus State

---

## Selection

Selection Background

#264F78

Selection Text

#FFFFFF

---

## Status

Success

#13A10E

Warning

#F9F1A5

Error

#E74856

---

## Divider

Border

#303030

Sub Border

#202020

---

# TYPOGRAPHY

## Primary Font

Desktop

Cascadia Mono

Fallback

Consolas

JetBrains Mono

monospace

---

## Korean Font

D2Coding

Pretendard Mono

Galmuri

---

## Font Size

Sidebar

13px

Body

15px

Editor

16px

Title

18px

Large Title

24px

---

## Font Weight

Normal

400

Title

600

Bold

700

---

# LAYOUT

## Structure

Top Header

Sidebar

Editor Area

Bottom Status Bar

---

## Layout Example

+----------------------------------+
| Header                           |
+---------+------------------------+
| Sidebar |                        |
|         |       Editor           |
|         |                        |
+---------+------------------------+
| Status Bar                       |
+----------------------------------+

---

# HEADER

높이

48px

배경

#111111

하단 Border

#303030

---

## Header Components

Left

Hamburger Menu

Center

Current Folder Name

Right

Search

New Note

---

# SIDEBAR

기본 상태

Hidden

햄버거 버튼 클릭 시 슬라이드 인

---

## Width

320px

Mobile

85vw

Desktop

320px

---

## Sidebar Content

Folders

Recent Notes

Pinned Notes

Tags

Settings

---

# NOTE LIST

Apple Notes 구조를 따른다.

각 노트 표시

제목

수정 시간

미리보기 1줄

---

## Item Height

56px

---

## Active Note

Background

#264F78

Text

#FFFFFF

---

# EDITOR

가장 중요한 영역

---

## Background

#0C0C0C

---

## Text Area

Padding

24px

Line Height

1.8

Max Width

900px

Centered

---

## Cursor

Windows Terminal 스타일

Blinking Bar Cursor

Color

#CCCCCC

---

# NOTE TITLE

Font Size

24px

Weight

600

Color

#FFFFFF

Margin Bottom

16px

---

# BODY TEXT

Font Size

16px

Color

#CCCCCC

Line Height

1.8

---

# SEARCH

Apple Notes 스타일

실시간 검색

---

## Search Bar

Background

#151515

Border

#303030

Height

40px

---

# TAG SYSTEM

Format

#work

#idea

#todo

#meeting

---

## Tag Color

Text

#3A96DD

Background

Transparent

---

# STATUS BAR

높이

28px

배경

#111111

상단 Border

#303030

---

## 표시 정보

Total Notes

Current Folder

Last Saved

Sync Status

---

# ICON POLICY

최소 사용 원칙

---

## 허용

Menu

Search

Add

Pin

Folder

Tag

Settings

---

## 금지

컬러풀 아이콘

3D 아이콘

Illustration

Emoji 기반 UI

---

# ANIMATION

최소화

---

## 허용

Sidebar Slide

150~200ms

Fade

100ms

Hover

100ms

---

## 금지

Bounce

Elastic

Spring

Parallax

Complex Motion

---

# ACCESSIBILITY

최소 명암비

4.5:1

---

Keyboard Navigation 필수

Tab

Shift+Tab

Enter

Esc

지원

---

# DESIGN KEYWORD

Windows Terminal

Developer Tool

Apple Notes UX

Minimal

Monospace

Focused

Text First

Fast

Professional
