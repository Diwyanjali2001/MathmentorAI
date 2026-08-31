
## AI-Powered Adaptive Mathematics Learning System

Math Mentor AI is an AI-powered adaptive learning platform designed for Grade 6–11 Mathematics students. The system provides a personalised learning experience by combining Mathematics lessons, quizzes, performance tracking, weakness detection, personalised recommendations, and AI-based tutoring.

The platform supports both **English and Sinhala**, helping students access Mathematics learning support in their preferred language.

---

## Project Overview

Traditional learning approaches may not provide personalised support for every student. Students have different levels of mathematical understanding, and teachers may find it difficult to continuously identify individual weaknesses.

Math Mentor AI addresses this problem by analysing student quiz performance and identifying areas where additional learning support may be required.

The system follows a continuous learning process:

**Lessons → Quizzes → Results → Performance Analysis → Weakness Detection → Recommendations → AI Tutor**
<img width="707" height="563" alt="Screenshot from 2026-08-28 21-38-31" src="https://github.com/user-attachments/assets/19573eaa-ba2d-4011-9488-bacee1de55c4" />
# Math Mentor AI

Students can learn Mathematics through lessons, practise using quizzes, monitor their progress, and receive AI-powered explanations when they have difficulty understanding a problem.

---
<img width="744" height="486" alt="Screenshot from 2026-08-28 21-32-06" src="https://github.com/user-attachments/assets/d9160d4f-3a12-40c7-ad5d-4855d7d39c1b" />

## Main Features

### Student Module

- Student registration and login
- Grade 6–11 Mathematics learning
- Topic-based lessons
- Topic-based quizzes
- Quiz results
- Progress tracking
- Weak topic identification
- Personalised recommendations
- AI Tutor
- Step-by-step mathematical explanations
- English and Sinhala language support

### Teacher Module

- Teacher dashboard
- Manage Mathematics lessons
- Create and manage quizzes
- Add and edit questions
- View student records
- Monitor student performance
- View quiz results
- Identify students who may require additional support

### AI Module

The AI module provides intelligent learning assistance through:

- Student performance analysis
- Weak topic detection
- Personalised learning recommendations
- Step-by-step mathematical explanations
- Wrong-answer explanations
- Mathematics question answering
- English and Sinhala AI assistance

---

## System Architecture

```text
                    React.js Frontend
                           |
                        REST API
                           |
                           v
                  Spring Boot Backend
                     /           \
                    /             \
                   v               v
             MySQL Database    Python AI Module
