---
title: "Perennial: A Spaced-Repetition News Quiz"
description: "A news-literacy app that uses spaced repetition and AI-graded recall to help people actually remember the news — designed and built as a product, not a course."
thumbnail: "/media/courses/perennial-cover.jpg"
tags: ["Instructional Design", "EdTech", "AI", "Spaced Repetition"]
level: "Public Learning App"
ctaLabel: "Try Perennial"
ctaUrl: "https://bewildered-goals-015722.framer.app"
order: 1
---

## Project overview

Perennial is a weekly news quiz built around a simple observation: we read the news
constantly but remember almost none of it a month later. Built as my capstone project for
DGMD E-1, Fall 2026, Perennial applies the same spaced-repetition principles that make
flashcard apps work for language learning to current events — resurfacing a question just
before you'd otherwise forget the answer.

## How it works

1. **Weekly questions** — Each week brings a new set of questions drawn from the
   headlines, each one linked back to the story it came from.
2. **Spaced repetition** — Answer a question correctly and it comes back later. Miss it
   and it returns sooner, right before you'd forget it again.
3. **Type your answer** — Instead of picking from a list, you type what you remember, so
   you're actually practicing recall, not just recognizing a familiar option.
4. **Your library** — Every question you've answered is searchable, with a record of how
   often you recalled it on the first try and the option to let a question go or bring it
   back.
5. **Free** — No membership, no ads. Perennial only keeps track of your name, your email,
   and your answer history.
6. **Close counts** — A typed answer gets a quick AI check to see if you had it right,
   even if you only remembered part of it.
7. **A second chance** — Can't recall it? Pick from four choices instead. Recognizing the
   answer still helps it stick, and the question comes back sooner next time.
8. **Checked by editors** — Human editors write every question and review the answers,
   including the ones AI has already checked.

![Screenshot of the Perennial "How it works" section](/media/courses/perennial-how-it-works.png)

A due question, with the typed-recall field in action:

![Screenshot of a due question in Perennial, with a text field to type the answer](/media/courses/perennial-quiz.png)

Get it wrong, and Perennial falls back to multiple choice instead of just marking it missed:

![Screenshot of a Perennial question after an incorrect typed answer, now showing four multiple-choice options](/media/courses/perennial-multiple-choice.jpg)

And the library, where answered questions can be searched, reviewed, or let go:

![Screenshot of the Perennial library, showing questions in rotation and let go](/media/courses/perennial-library.png)

## Design & build

The prototype is built in Framer, with a Convex backend handling accounts, question
scheduling, and the spaced-repetition logic. Claude grades each typed answer for accuracy,
with human editors writing every question and reviewing both the correct and incorrect
answers AI has already sorted:

![Screenshot of the Perennial editor view, showing correct and incorrect answers for a question](/media/courses/perennial-editor.png)

No membership and no ads — just weekly questions, a login, and a personal library of what
you've learned.

## Who this is for

Perennial sits within my instructional design work, applying learning-science principles
— spaced repetition, active recall, low-stakes retrieval practice — to a product built
for anyone who wants to actually retain the news they read, not just skim it.
