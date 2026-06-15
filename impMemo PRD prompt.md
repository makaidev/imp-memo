You are a senior full-stack engineer.

Build a production-ready MVP called IMP-MEMO.

# Concept

IMP-MEMO is a lightweight note-taking application designed for QOM (Quick Ontology Memo).

The app is NOT an AI application.

The app is NOT a knowledge graph viewer.

The app is an ontology-oriented text input tool.

Primary goal:

Capture thoughts quickly and export structured ontology-ready data.

# Tech Stack

React

TypeScript

Vite

IndexedDB

TailwindCSS

No backend

No authentication

No cloud services

No API dependencies

Must work completely offline.

# Core Features

1. Create note

2. Edit note

3. Delete note

4. Auto-save

5. Full-text search

6. Tag filtering

7. Export

* QOM
* JSON
* Markdown
* CSV

8. Import QOM files

# QOM Syntax

@Entity

@@Type

// Note

property: value

!! Important

?? Question

:: Decision

> Task

> > Completed Task

#Tag

@Entity --relation--> @Entity

# Parser Requirements

Create a parser that converts QOM text into structured JSON.

Return:

entities

types

properties

relations

tasks

questions

decisions

tags

notes

# UI Requirements

Minimalist

Fast

Distraction-free

Modern typography

No graph view

No dashboards

No project management features

No AI features

Single purpose application

# Layout

Left Sidebar

* Notes

Top Bar

* Search

Main Area

* Editor

Bottom Bar

* Export buttons

# Performance

Must support 10,000+ notes.

Instant search.

Auto-save under 100ms.

# Deliverables

Complete source code.

Folder structure.

README.

QOM parser module.

Example notes.

Build instructions.

Production-ready MVP.
